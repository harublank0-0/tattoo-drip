/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import app from "@adonisjs/core/services/app";
import router from "@adonisjs/core/services/router";
import { controllers } from "#generated/controllers";
import { ARTIST_SLUG } from "#modules/artists/validators/artist";
import { ACCOUNT_TOKEN } from "#modules/identity/account_tokens";
import { DEPOSIT_TOKEN } from "#modules/payments/deposit_links";
import { STORED_SLUG } from "#modules/tenancy/slugs";
import { middleware } from "#start/kernel";
import {
	throttleAccountLinks,
	throttleResetEmail,
	throttleResetRequest,
	throttleSignOutOthers,
	throttleSignOutOthersAccount,
	throttleSignup,
	throttleSignupEmail,
	throttleVerifyCooldown,
	throttleVerifyResend,
	throttleVideoSign,
} from "#start/limiter";

/**
 * The front door (TAT-100): there is no landing page, so / sends a signed-in
 * user to /dashboard (their studio) and anyone else to the sign-in page. The
 * Tattoo Drip wordmark links here.
 */
router
	.get("/", ({ auth, response }) =>
		response.redirect().toPath(auth.isAuthenticated ? "/dashboard" : "/login"),
	)
	.as("home");

router
	.group(() => {
		router.get("signup", [controllers.NewAccount, "create"]);
		// Every signup counts per client address, then per address named
		// (TAT-8, TAT-18); a taken address gets the same answer as a new one.
		router
			.post("signup", [controllers.NewAccount, "store"])
			.use([throttleSignup, throttleSignupEmail]);
		router
			.get("signup/sent", [controllers.NewAccount, "sent"])
			.as("new_account.sent");

		router.get("login", [controllers.Session, "create"]);
		router.post("login", [controllers.Session, "store"]);

		/**
		 * Password reset (TAT-18). Asking for a link counts per client
		 * address, then per address named; the link and the new password
		 * count per client address. The link's token lives in the session,
		 * never in a page's URL.
		 */
		router
			.get("forgot-password", [controllers.PasswordReset, "create"])
			.as("password_reset.create");
		router
			.post("forgot-password", [controllers.PasswordReset, "store"])
			.use([throttleResetRequest, throttleResetEmail])
			.as("password_reset.store");
		router
			.get("forgot-password/sent", [controllers.PasswordReset, "sent"])
			.as("password_reset.sent");
		router
			.get("reset-password/:token", [controllers.PasswordReset, "link"])
			.where("token", ACCOUNT_TOKEN)
			.use(throttleAccountLinks)
			.as("password_reset.link");
		router
			.get("reset-password", [controllers.PasswordReset, "edit"])
			.as("password_reset.edit");
		router
			.post("reset-password", [controllers.PasswordReset, "update"])
			.use(throttleAccountLinks)
			.as("password_reset.update");
	})
	.use(middleware.guest());

/**
 * Pages of one tenant. The tenant middleware checks the user's membership
 * on every request and 404s anyone else; read the tenant with
 * tenantContext(ctx). The role middleware then lets the member through only
 * if TENANT_ROUTE_ROLES (#modules/tenancy/access) gives their role the
 * route (TAT-30). Every tenant route goes in this group and needs a name
 * and an entry in that table (a test checks).
 */
router
	.group(() => {
		router
			.get("/", [controllers.Dashboard, "tenantHome"])
			.as("tenant.dashboard");

		router
			.get("inventory", [controllers.Inventory, "index"])
			.as("tenant.inventory.index");
		router
			.post("inventory", [controllers.Inventory, "store"])
			.as("tenant.inventory.store");
		router
			.get("inventory/export.csv", [controllers.Inventory, "exportCsv"])
			.as("tenant.inventory.export");
		router
			.post("inventory/import", [controllers.Inventory, "importCsv"])
			.as("tenant.inventory.import");
		router
			.get("inventory/lots.csv", [controllers.Inventory, "exportLotsCsv"])
			.as("tenant.inventory.lots.export");

		router
			.get("inventory/:id", [controllers.Inventory, "show"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.show");
		router
			.put("inventory/:id", [controllers.Inventory, "update"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.update");
		router
			.post("inventory/:id/movements", [controllers.Inventory, "movement"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.movement");
		router
			.put("inventory/:id/tracking", [controllers.Inventory, "tracking"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.tracking");
		router
			.put("inventory/:id/lot-expiry", [controllers.Inventory, "lotExpiry"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.lots.expiry");
		router
			.delete("inventory/:id", [controllers.Inventory, "archive"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.archive");
		router
			.post("inventory/:id/restore", [controllers.Inventory, "restore"])
			.where("id", router.matchers.uuid())
			.as("tenant.inventory.restore");

		// The studio's customer-side money (docs/payments-paybridgenp.md).
		router
			.get("transactions", [controllers.Transactions, "index"])
			.as("tenant.transactions.index");
		router
			.get("transactions/export.csv", [controllers.Transactions, "exportCsv"])
			.as("tenant.transactions.export");
		router
			.post("transactions/:id/sync", [controllers.Transactions, "sync"])
			.where("id", router.matchers.uuid())
			.as("tenant.transactions.sync");

		// Today (TAT-107): every member's home, what needs them right now.
		router.get("today", [controllers.Today, "show"]).as("tenant.today");

		/**
		 * Studio settings: owners only (TENANT_ROUTE_ROLES). Every settings
		 * route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("/", ({ params, response }) =>
						response
							.redirect()
							.toRoute("tenant.settings.profile", { tenant: params.tenant }),
					)
					.as("tenant.settings");
				router
					.get("profile", [controllers.StudioProfile, "show"])
					.as("tenant.settings.profile");
				router
					.put("profile", [controllers.StudioProfile, "update"])
					.as("tenant.settings.profile.update");
				router
					.put("slug", [controllers.StudioSlug, "update"])
					.as("tenant.settings.slug.update");
				// The studio's cover photo (TAT-116).
				router
					.put("cover", [controllers.StudioCover, "update"])
					.as("tenant.settings.cover.update");
				router
					.delete("cover", [controllers.StudioCover, "destroy"])
					.as("tenant.settings.cover.destroy");
				// The studio page's look and logo (TAT-56).
				router
					.get("look", [controllers.PageLook, "show"])
					.as("tenant.settings.look");
				router
					.put("look", [controllers.PageLook, "update"])
					.as("tenant.settings.look.update");
				router
					.put("logo", [controllers.StudioLogo, "update"])
					.as("tenant.settings.logo.update");
				router
					.delete("logo", [controllers.StudioLogo, "destroy"])
					.as("tenant.settings.logo.destroy");
				// Which tile the logo sits on (TAT-123).
				router
					.put("logo/tile", [controllers.StudioLogo, "tile"])
					.as("tenant.settings.logo.tile.update");
				router
					.get("payments", [controllers.PaymentMethods, "index"])
					.as("tenant.settings.payments");
				// The studio's own PayBridgeNP project, for clients' online
				// deposits (docs/payments-paybridgenp.md).
				router
					.get("online-payments", [controllers.OnlinePayments, "show"])
					.as("tenant.settings.online_payments");
				router
					.post("online-payments", [controllers.OnlinePayments, "connect"])
					.as("tenant.settings.online_payments.connect");
				router
					.delete("online-payments", [controllers.OnlinePayments, "disconnect"])
					.as("tenant.settings.online_payments.disconnect");
				// The studio's TattooDrip subscription (PayBridgeNP Billing).
				router
					.get("billing", [controllers.Billing, "show"])
					.as("tenant.settings.billing");
				router
					.post("billing/subscription", [controllers.Billing, "subscribe"])
					.as("tenant.settings.billing.subscribe");
				router
					.post("billing/subscription/cancel", [controllers.Billing, "cancel"])
					.as("tenant.settings.billing.cancel");
				router
					.post("billing/subscription/plan", [
						controllers.Billing,
						"changePlan",
					])
					.as("tenant.settings.billing.change_plan");
				router
					.post("billing/sync", [controllers.Billing, "sync"])
					.as("tenant.settings.billing.sync");
				router
					.post("billing/invoices/:id/pay", [controllers.Billing, "pay"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.billing.pay");
				router
					.put("deposits", [controllers.DepositSettings, "update"])
					.as("tenant.settings.deposits.update");
				router
					.get("payments/new", [controllers.PaymentMethods, "create"])
					.as("tenant.settings.payments.create");
				router
					.post("payments", [controllers.PaymentMethods, "store"])
					.as("tenant.settings.payments.store");
				router
					.put("payments/:id", [controllers.PaymentMethods, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.payments.update");
				router
					.get("payments/:id/edit", [controllers.PaymentMethods, "edit"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.payments.edit");
				router
					.post("payments/:id/move", [controllers.PaymentMethods, "move"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.payments.move");
				router
					.delete("payments/:id", [controllers.PaymentMethods, "destroy"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.payments.destroy");
				// The studio's chat messages (TAT-52). The kind is a body field
				// per message, never a path segment.
				router
					.get("messages", [controllers.MessageTemplates, "show"])
					.as("tenant.settings.messages");
				router
					.put("messages", [controllers.MessageTemplates, "update"])
					.as("tenant.settings.messages.update");
				// Good to know and opening hours (TAT-128): one page, three forms
				// (the texts, the week, closed days), so the writes redirect back.
				router
					.get("good-to-know", [controllers.GoodToKnow, "show"])
					.as("tenant.settings.good_to_know");
				router
					.put("good-to-know", [controllers.GoodToKnow, "update"])
					.as("tenant.settings.good_to_know.update");
				router
					.put("hours", [controllers.GoodToKnow, "updateHours"])
					.as("tenant.settings.hours.update");
				router
					.post("closed-days", [controllers.GoodToKnow, "storeClosedDays"])
					.as("tenant.settings.closed_days.store");
				router
					.delete("closed-days/:id", [
						controllers.GoodToKnow,
						"destroyClosedDays",
					])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.closed_days.destroy");
				// The studio's own FAQ and policies: one page, two lists saved whole.
				router
					.get("faq-policies", [controllers.StudioContent, "show"])
					.as("tenant.settings.faq_policies");
				router
					.put("faq-policies/faq", [controllers.StudioContent, "updateFaq"])
					.as("tenant.settings.faq_policies.faq.update");
				router
					.put("faq-policies/policies", [
						controllers.StudioContent,
						"updatePolicies",
					])
					.as("tenant.settings.faq_policies.policies.update");
				// Members and invitations (TAT-33). A new invitation's link is
				// shown once, on the members page.
				router
					.get("members", [controllers.Members, "index"])
					.as("tenant.settings.members");
				router
					.post("members/invitations", [controllers.Members, "invite"])
					.as("tenant.settings.members.invitations.store");
				router
					.post("members/invitations/:id/renew", [controllers.Members, "renew"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.members.invitations.renew");
				router
					.delete("members/invitations/:id", [controllers.Members, "revoke"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.members.invitations.destroy");
				router
					.put("members/:id/role", [controllers.Members, "role"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.members.role.update");
				router
					.put("members/:id/inventory", [
						controllers.Members,
						"inventoryAccess",
					])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.members.inventory.update");
				router
					.delete("members/:id", [controllers.Members, "remove"])
					.where("id", router.matchers.uuid())
					.as("tenant.settings.members.destroy");
				// Discover (D04, docs/discover/publication-controls.md): the
				// listing, its consent and city, and a preview. One page; the
				// writes redirect back to it.
				router
					.get("discover", [controllers.DiscoverSettings, "show"])
					.as("tenant.settings.discover");
				router
					.get("discover/preview", [controllers.DiscoverSettings, "preview"])
					.as("tenant.settings.discover.preview");
				router
					.put("discover/place", [controllers.DiscoverSettings, "updatePlace"])
					.as("tenant.settings.discover.place.update");
				router
					.post("discover/listing", [controllers.DiscoverSettings, "enable"])
					.as("tenant.settings.discover.listing.store");
				router
					.delete("discover/listing", [controllers.DiscoverSettings, "disable"])
					.as("tenant.settings.discover.listing.destroy");
			})
			.prefix("/settings");

		/**
		 * Artist profiles: owners manage every one; an artist edits only the
		 * profile linked to them (TENANT_ROUTE_ROLES,
		 * ArtistService.findEditable). Every artists route goes in this group
		 * (a test checks).
		 */
		router
			.group(() => {
				router.get("/", [controllers.Artists, "index"]).as("tenant.artists");
				// The member's own profile (TAT-30): its edit page, or a note.
				router
					.get("mine", [controllers.Artists, "mine"])
					.as("tenant.artists.mine");
				router
					.get("new", [controllers.Artists, "create"])
					.as("tenant.artists.create");
				router
					.post("/", [controllers.Artists, "store"])
					.as("tenant.artists.store");
				router
					.get(":id/edit", [controllers.Artists, "edit"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.edit");
				router
					.put(":id", [controllers.Artists, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.update");
				router
					.delete(":id", [controllers.Artists, "destroy"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.destroy");
				// Archiving (studio packages, phase 2): owners only; restoring goes
				// through the package gate (PackageGate.checkArtistActivation).
				router
					.post(":id/archive", [controllers.Artists, "archive"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.archive");
				router
					.post(":id/restore", [controllers.Artists, "restore"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.restore");
				// The artist's own Discover switch (D04): an owner any profile, an
				// artist their own (ArtistService.findEditable).
				router
					.put(":id/discover", [controllers.ArtistDiscover, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.discover.update");
				// An artist's work photos (TAT-116): the upload names the artist,
				// the others name the photo. One :id per route.
				router
					.post(":id/photos", [controllers.WorkPhotos, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.photos.store");
				router
					.put("photos/:id", [controllers.WorkPhotos, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.photos.update");
				router
					.delete("photos/:id", [controllers.WorkPhotos, "destroy"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.photos.destroy");
				// Angles: a tattoo's photos in a new order (`:id` its lead), and
				// one angle taken out of its tattoo (`:id` the angle).
				router
					.put("photos/:id/order", [controllers.WorkPhotos, "order"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.photos.order");
				router
					.post("photos/:id/ungroup", [controllers.WorkPhotos, "ungroup"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.photos.ungroup");
				// Video angles: a video added to a tattoo (`:id` its lead). The
				// browser asks for a signed upload, PUTs the file straight to
				// storage, then finishes; the worker processes it.
				router
					.post("photos/:id/videos/sign", [controllers.WorkVideos, "sign"])
					.where("id", router.matchers.uuid())
					.use(throttleVideoSign)
					.as("tenant.artists.photos.videos.sign");
				router
					.post("photos/:id/videos", [controllers.WorkVideos, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.photos.videos.store");
				// The local disk's stand-in for R2's presigned PUT: development
				// and tests only, never registered in production (and the
				// handler refuses to run there too).
				if (!app.inProduction) {
					router
						.put("photos/:id/videos/stage", [controllers.WorkVideos, "stage"])
						.where("id", router.matchers.uuid())
						.as("tenant.artists.photos.videos.stage");
				}
				// An artist's flash designs (TAT-129), the same shape: the upload
				// names the artist, the others name the design. A design a request
				// names can't be removed; hiding it is a save.
				router
					.post(":id/flash", [controllers.FlashDesigns, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.flash.store");
				router
					.put("flash/:id", [controllers.FlashDesigns, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.flash.update");
				// One tap: mark a one-of-a-kind design claimed, or make it available
				// again (a body of `claimed`).
				router
					.put("flash/:id/claim", [controllers.FlashDesigns, "claim"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.flash.claim.update");
				router
					.delete("flash/:id", [controllers.FlashDesigns, "destroy"])
					.where("id", router.matchers.uuid())
					.as("tenant.artists.flash.destroy");
			})
			.prefix("/artists");

		/**
		 * A client's reference photo, deleted to free storage: owners only
		 * (TENANT_ROUTE_ROLES), from the inquiry, project or client page.
		 */
		router
			.delete("/references/:id", [controllers.References, "destroy"])
			.where("id", router.matchers.uuid())
			.as("tenant.references.destroy");

		/**
		 * The inquiry inbox: owners only (TENANT_ROUTE_ROLES); reference
		 * images are private to owners until a project is assigned. Every
		 * inbox route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.Inquiries, "index"])
					.as("tenant.inbox.index");
				router
					.get(":id", [controllers.Inquiries, "show"])
					.where("id", router.matchers.uuid())
					.as("tenant.inbox.show");
				router
					.post(":id/accept", [controllers.Inquiries, "accept"])
					.where("id", router.matchers.uuid())
					.as("tenant.inbox.accept");
				router
					.post(":id/decline", [controllers.Inquiries, "decline"])
					.where("id", router.matchers.uuid())
					.as("tenant.inbox.decline");
				// The inquiry page's chat links record the contact (TAT-52).
				router
					.post(":id/contacted", [controllers.Inquiries, "contacted"])
					.where("id", router.matchers.uuid())
					.as("tenant.inbox.contacted.store");
			})
			.prefix("/inbox");

		/**
		 * Clients: owners only (TENANT_ROUTE_ROLES); artists get their
		 * assigned projects, not the studio's client list. Every clients
		 * route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.Clients, "index"])
					.as("tenant.clients.index");
				router
					.get(":id", [controllers.Clients, "show"])
					.where("id", router.matchers.uuid())
					.as("tenant.clients.show");
				router
					.get(":id/edit", [controllers.Clients, "edit"])
					.where("id", router.matchers.uuid())
					.as("tenant.clients.edit");
				router
					.put(":id", [controllers.Clients, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.clients.update");
			})
			.prefix("/clients");

		/**
		 * Projects: owners, and the artist assigned to the project
		 * (ProjectService.findFor gives anyone else a 404). Money and the
		 * project's artist are owners only (TENANT_ROUTE_ROLES, and their
		 * services). Booking a session (new, store) is open to both;
		 * BookingService decides which artists a member may book. Every
		 * projects route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("new", [controllers.Bookings, "create"])
					.as("tenant.projects.create");
				router
					.post("/", [controllers.Bookings, "store"])
					.as("tenant.projects.store");
				router
					.get("/", [controllers.Projects, "index"])
					.as("tenant.projects.index");
				router
					.get(":id", [controllers.Projects, "show"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.show");
				router
					.post(":id/quotes", [controllers.Quotes, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.quotes.store");
				router
					.post(":id/quotes/accept", [controllers.Quotes, "accept"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.quotes.accept");
				// A direct booking's price, once (TAT-66).
				router
					.post(":id/price", [controllers.Quotes, "price"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.price.store");
				router
					.post(":id/moves", [controllers.ProjectChanges, "move"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.moves.store");
				router
					.put(":id/notes", [controllers.ProjectChanges, "notes"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.notes.update");
				router
					.post(":id/contacted", [controllers.ProjectChanges, "contacted"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.contacted.store");
				router
					.put(":id/artist", [controllers.ProjectChanges, "artist"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.artist.update");
				// Finishing (TAT-111): owners only (ProjectService.requireOwner gives
				// the assigned artist a 404 before the body is read).
				router
					.post(":id/finish", [controllers.ProjectChanges, "finish"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.finish.store");
				router
					.post(":id/complete", [controllers.ProjectChanges, "complete"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.complete.store");
				// A session on this project (TAT-85): owners, and the assigned
				// artist with their own profile (SessionService.scheduleFor).
				router
					.post(":id/sessions", [controllers.ProjectSessions, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.sessions.store");
				// Owners only: DepositLinkService gives anyone else a 404 (TAT-65).
				router
					.post(":id/deposit-link", [controllers.DepositLinks, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.deposit_link.store");
				// Owners only: PaymentService gives anyone else a 404 (TAT-66).
				router
					.post(":id/payments", [controllers.Payments, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.payments.store");
				router
					.post(":id/refunds", [controllers.Payments, "refund"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.refunds.store");
				router
					.post(":id/deposit-outcome", [controllers.Payments, "outcome"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.deposit_outcome.store");
				// "Ask for a review" (Reviews and Fresh ink, slice 2): owners and
				// the project's artist (ReviewLinkService through findFor), once
				// the tattoo work is done.
				router
					.post(":id/review-link", [controllers.ReviewLinks, "store"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.review_link.store");
				router
					.delete(":id/review-link", [controllers.ReviewLinks, "destroy"])
					.where("id", router.matchers.uuid())
					.as("tenant.projects.review_link.destroy");
			})
			.prefix("/projects");

		/**
		 * The Reviews page (Reviews and Fresh ink, slice 2): owners every
		 * review and post, an artist those of projects assigned to their own
		 * profile (StudioReviewService). The studio decides on a post and
		 * replies to or reports a review; no route edits or hides a review or
		 * edits a post (rulings 6 and 7).
		 * Every reviews route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.Reviews, "index"])
					.as("tenant.reviews.index");
				router
					.post("posts/:id/approve", [controllers.Reviews, "approve"])
					.where("id", router.matchers.uuid())
					.as("tenant.reviews.posts.approve");
				router
					.post("posts/:id/decline", [controllers.Reviews, "decline"])
					.where("id", router.matchers.uuid())
					.as("tenant.reviews.posts.decline");
				router
					.post("posts/:id/unpublish", [controllers.Reviews, "unpublish"])
					.where("id", router.matchers.uuid())
					.as("tenant.reviews.posts.unpublish");
				router
					.put(":id/reply", [controllers.Reviews, "reply"])
					.where("id", router.matchers.uuid())
					.as("tenant.reviews.reply.update");
				router
					.delete(":id/reply", [controllers.Reviews, "deleteReply"])
					.where("id", router.matchers.uuid())
					.as("tenant.reviews.reply.destroy");
				router
					.post(":id/report", [controllers.Reviews, "report"])
					.where("id", router.matchers.uuid())
					.as("tenant.reviews.report.store");
			})
			.prefix("/reviews");

		/**
		 * Decisions on one payment (TAT-66): owners only (TENANT_ROUTE_ROLES),
		 * and PaymentService.findFor checks again. Every payments route goes
		 * in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.post(":id/verify", [controllers.Payments, "verify"])
					.where("id", router.matchers.uuid())
					.as("tenant.payments.verify");
				router
					.post(":id/reject", [controllers.Payments, "reject"])
					.where("id", router.matchers.uuid())
					.as("tenant.payments.reject");
				router
					.post(":id/reverse", [controllers.Payments, "reverse"])
					.where("id", router.matchers.uuid())
					.as("tenant.payments.reverse");
				// Frees the storage of a decided payment's screenshot.
				router
					.delete(":id/proof", [controllers.Payments, "destroyProof"])
					.where("id", router.matchers.uuid())
					.as("tenant.payments.proof.destroy");
			})
			.prefix("/payments");

		/**
		 * One session's outcome and time (TAT-85): owners any session, an
		 * artist only their own on a project assigned to them
		 * (SessionService.findChangeable gives anyone else a 404). Every
		 * sessions route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.post(":id/outcome", [controllers.ProjectSessions, "outcome"])
					.where("id", router.matchers.uuid())
					.as("tenant.sessions.outcome");
				router
					.post(":id/move", [controllers.ProjectSessions, "move"])
					.where("id", router.matchers.uuid())
					.as("tenant.sessions.move");
			})
			.prefix("/sessions");

		/**
		 * The calendar: owners (the whole studio or one artist) and artists
		 * (their own sessions); CalendarService decides what each member
		 * sees. Every calendar route goes in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.Calendar, "index"])
					.as("tenant.calendar.index");
			})
			.prefix("/calendar");

		/**
		 * The portfolio (Studio OS): every work photo an owner may see, or an
		 * artist's own. Its writes are the artist work photo routes and the
		 * bulk route, with a `back` to this page.
		 */
		router
			.get("/portfolio", [controllers.Portfolio, "index"])
			.as("tenant.portfolio");
		// Several photos at once: publish, unpublish, move, delete, or group
		// as one tattoo.
		router
			.post("/portfolio/bulk", [controllers.Portfolio, "bulk"])
			.as("tenant.portfolio.bulk");

		/**
		 * AI Design Lab (docs/design-lab.md): every member's private concept
		 * workspace. DesignLabService scopes each record (owners every design
		 * project, an artist their own); every route is a 404 while
		 * DESIGN_LAB_PROVIDER is off. Every Design Lab route goes in this group.
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.DesignLab, "index"])
					.as("tenant.design_lab.index");
				router
					.get("history", [controllers.DesignLab, "history"])
					.as("tenant.design_lab.history");
				router
					.post("/", [controllers.DesignLab, "store"])
					.as("tenant.design_lab.store");
				router
					.get(":id", [controllers.DesignLab, "show"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.show");
				router
					.put(":id", [controllers.DesignLab, "update"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.update");
				router
					.delete(":id", [controllers.DesignLab, "destroy"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.destroy");
				router
					.post(":id/generations", [controllers.DesignLab, "generate"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.generate");
				router
					.get(":id/status", [controllers.DesignLab, "status"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.status");
				router
					.post("generations/:id/retry", [controllers.DesignLab, "retry"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.retry");
				router
					.put("assets/:id", [controllers.DesignLab, "updateAsset"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.assets.update");
				router
					.post("assets/:id/select", [controllers.DesignLab, "selectAsset"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.assets.select");
				router
					.get("assets/:id/download", [controllers.DesignLab, "download"])
					.where("id", router.matchers.uuid())
					.as("tenant.design_lab.assets.download");
			})
			.prefix("/design-lab");

		/**
		 * Each member's own alerts (TAT-52): owners and artists; AlertService
		 * scopes every read and write to the member. Every alerts route goes
		 * in this group (a test checks).
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.Alerts, "index"])
					.as("tenant.alerts.index");
				router
					.post("read", [controllers.Alerts, "readAll"])
					.as("tenant.alerts.read");
				router
					.post(":id/open", [controllers.Alerts, "open"])
					.where("id", router.matchers.uuid())
					.as("tenant.alerts.open");
			})
			.prefix("/alerts");
	})
	.prefix("/t/:tenant")
	.use([
		middleware.auth(),
		middleware.dbContext(),
		middleware.tenant(),
		middleware.role(),
		// Studio packages (phase 3): refuses what the package state doesn't
		// allow, by ROUTE_CAPABILITIES; observe mode only logs.
		middleware.packages(),
	]);

/**
 * Email confirmation links (TAT-18): open to guests and to whoever is signed
 * in (the link proves the mailbox and signs nobody in), so in no group. The
 * link's GET and the POST count per client address.
 */
router
	.get("verify-email/:token", [controllers.EmailVerification, "link"])
	.where("token", ACCOUNT_TOKEN)
	.use(throttleAccountLinks)
	.as("email_verification.link");
router
	.get("verify-email", [controllers.EmailVerification, "show"])
	.as("email_verification.show");
router
	.post("verify-email", [controllers.EmailVerification, "confirm"])
	.use(throttleAccountLinks)
	.as("email_verification.confirm");

/**
 * Invitation links (TAT-33): the GET from the chat only stages the token
 * and opens /invitations, whose URL holds no token. Open to guests and to
 * whoever is signed in, so in no group; joining is the POST in the
 * signed-in group below. The link counts per client address.
 */
router
	.get("invitations/:token", [controllers.Invitations, "link"])
	.where("token", ACCOUNT_TOKEN)
	.use(throttleAccountLinks)
	.as("invitations.link");
router
	.get("invitations", [controllers.Invitations, "show"])
	.as("invitations.show");

router
	.group(() => {
		router.get("dashboard", [controllers.Dashboard, "show"]).as("dashboard");
		router.post("logout", [controllers.Session, "destroy"]);

		// The unconfirmed account's own page (TAT-18): where verifiedEmail
		// sends it, and "Send a new link" (one a minute, five an hour).
		router
			.get("confirm-email", [controllers.EmailVerification, "notice"])
			.as("email_verification.notice");
		router
			.post("confirm-email", [controllers.EmailVerification, "resend"])
			.use([throttleVerifyCooldown, throttleVerifyResend])
			.as("email_verification.resend");

		// Creating a tenant needs a confirmed address (TAT-18).
		router
			.get("onboarding", [controllers.Onboarding, "create"])
			.use(middleware.verifiedEmail());
		router
			.post("onboarding", [controllers.Onboarding, "store"])
			.use(middleware.verifiedEmail());

		// Joining a studio through an invitation (TAT-33): a confirmed
		// address, and the account links' limit.
		router
			.post("invitations", [controllers.Invitations, "accept"])
			.use([middleware.verifiedEmail(), throttleAccountLinks])
			.as("invitations.accept");

		// The person's own account (TAT-95): no studio, every action on the
		// signed-in account. A change counts inside the handler (its wrong
		// current passwords, and the successful changes, which only a success
		// spends); signing out other devices counts per account and network,
		// then per account.
		router.get("account", [controllers.Account, "show"]).as("account.show");
		router
			.put("account/password", [controllers.Account, "changePassword"])
			.as("account.password.update");
		router
			.post("account/sign-out-others", [controllers.Account, "signOutOthers"])
			.use([throttleSignOutOthers, throttleSignOutOthersAccount])
			.as("account.sign_out_others");
	})
	.use([middleware.auth(), middleware.dbContext()]);

/**
 * TattooDrip's own staff pages (docs/payments-paybridgenp.md): accounts
 * listed in PLATFORM_ADMIN_EMAILS; anyone else gets a 404.
 */
router
	.group(() => {
		router
			.get("/", ({ response }) => response.redirect().toRoute("admin.studios"))
			.as("admin.index");
		router
			.get("studios", [controllers.AdminStudios, "index"])
			.as("admin.studios");
		router
			.get("studios/:slug", [controllers.AdminStudios, "show"])
			.as("admin.studios.show");
		router
			.post("studios/:slug/discover/suspend", [
				controllers.AdminStudios,
				"suspendDiscover",
			])
			.as("admin.studios.discover.suspend");
		router
			.post("studios/:slug/discover/restore", [
				controllers.AdminStudios,
				"restoreDiscover",
			])
			.as("admin.studios.discover.restore");
		router
			.post("studios/:slug/photos/:photo/suspend", [
				controllers.AdminStudios,
				"suspendPhoto",
			])
			.as("admin.studios.photos.suspend");
		router
			.post("studios/:slug/photos/:photo/restore", [
				controllers.AdminStudios,
				"restorePhoto",
			])
			.as("admin.studios.photos.restore");
		// Pilot grants (studio packages, ruling 7): the same service as
		// `packages:pilot`, plus ending a running grant early.
		router
			.post("studios/:slug/pilot", [controllers.AdminStudios, "grantPilot"])
			.as("admin.studios.pilot.grant");
		router
			.post("studios/:slug/pilot/end", [controllers.AdminStudios, "endPilot"])
			.as("admin.studios.pilot.end");
		router
			.get("reports", [controllers.AdminReviews, "reports"])
			.as("admin.reports");
		router
			.post("reviews/:id/takedown", [
				controllers.AdminReviews,
				"takedownReview",
			])
			.as("admin.reviews.takedown");
		router
			.post("reviews/:id/restore", [controllers.AdminReviews, "restoreReview"])
			.as("admin.reviews.restore");
		router
			.post("reviews/:id/dismiss", [controllers.AdminReviews, "dismiss"])
			.as("admin.reviews.dismiss");
		router
			.post("reviews/:id/reply/takedown", [
				controllers.AdminReviews,
				"takedownReply",
			])
			.as("admin.reviews.reply.takedown");
		router
			.post("reviews/:id/reply/restore", [
				controllers.AdminReviews,
				"restoreReply",
			])
			.as("admin.reviews.reply.restore");
		router
			.post("posts/:id/takedown", [controllers.AdminReviews, "takedownPost"])
			.as("admin.posts.takedown");
		router
			.post("posts/:id/restore", [controllers.AdminReviews, "restorePost"])
			.as("admin.posts.restore");
		router
			.get("metrics", [controllers.AdminMetrics, "index"])
			.as("admin.metrics");
		router
			.get("accounts", [controllers.AdminAccounts, "index"])
			.as("admin.accounts");
		router
			.post("accounts/verify", [controllers.AdminAccounts, "verify"])
			.as("admin.accounts.verify");
		router
			.get("billing", [controllers.Admin, "billingIndex"])
			.as("admin.billing");
		router
			.post("billing/end-access", [controllers.Admin, "endAccess"])
			.as("admin.billing.end_access");
		router
			.get("payments", [controllers.Admin, "gatewaysIndex"])
			.as("admin.payments");
		router
			.post("payments/review", [controllers.Admin, "review"])
			.as("admin.payments.review");
	})
	.prefix("/admin")
	.use([middleware.auth(), middleware.dbContext(), middleware.platformAdmin()]);

/**
 * The public API (TAT-32): stateless and cookieless (the session, CSRF,
 * auth and Inertia middleware skip /api), CORS open without credentials,
 * { data } and { error } envelopes (#services/public_api_errors). Every /api
 * route goes in this group and runs publicApi first (a test checks). Cache
 * a read with middleware.publicCache(); everything else is no-store. Every
 * request is counted per caller before its body (PublicGateMiddleware,
 * router.use) and a studio's reads after publicTenant (apiLimit, TAT-38).
 */
router
	.group(() => {
		/**
		 * PayBridgeNP's webhooks (docs/payments-paybridgenp.md): no body
		 * parser and no per-address budget (BodyParserMiddleware,
		 * PublicGateMiddleware); the handler reads the raw body, at most 64 KB,
		 * and checks its signature before anything else. A studio's URL holds
		 * its connection's random key (32 base64url characters).
		 */
		router
			.post("/webhooks/paybridgenp/platform", [
				controllers.PaybridgeWebhooks,
				"platform",
			])
			.as("api.v1.webhooks.platform");
		router
			.post("/webhooks/paybridgenp/studios/:key", [
				controllers.PaybridgeWebhooks,
				"studio",
			])
			.where("key", /^[A-Za-z0-9_-]{32}$/)
			.as("api.v1.webhooks.studio");

		// The platform's tattoo styles (TAT-126): the fixed list, the same for
		// everyone and under no studio, so it is cached like the studio's reads.
		router
			.get("/styles", [controllers.PublicStyles, "index"])
			.use(middleware.publicCache())
			.as("api.v1.styles.index");

		/**
		 * Discover (D03, docs/discover/api.md): what every listed studio
		 * publishes, under no studio and with no tenant or user context. The
		 * reads go only through the `discovery` views (D02,
		 * DiscoveryService). Slugs and ids of the wrong shape are the router's
		 * 404 without a query. Cached for a minute, and a minute stale: a studio
		 * that stops listing leaves every answer within two.
		 */
		router
			.group(() => {
				router
					.get("/studios", [controllers.Discover, "studios"])
					.as("api.v1.discover.studios.index");
				router
					.get("/studios/:studio", [controllers.Discover, "studio"])
					.where("studio", STORED_SLUG)
					.as("api.v1.discover.studios.show");
				router
					.get("/studios/:studio/artists", [
						controllers.Discover,
						"studioArtists",
					])
					.where("studio", STORED_SLUG)
					.as("api.v1.discover.studios.artists.index");
				router
					.get("/studios/:studio/artists/:artist", [
						controllers.Discover,
						"studioArtist",
					])
					.where("studio", STORED_SLUG)
					.where("artist", ARTIST_SLUG)
					.as("api.v1.discover.studios.artists.show");
				// Reviews and Fresh ink (slice 4): a profile's reviews and Fresh ink.
				router
					.get("/studios/:studio/reviews", [
						controllers.Discover,
						"studioReviews",
					])
					.where("studio", STORED_SLUG)
					.as("api.v1.discover.studios.reviews.index");
				router
					.get("/studios/:studio/fresh-ink", [
						controllers.Discover,
						"studioFreshInk",
					])
					.where("studio", STORED_SLUG)
					.as("api.v1.discover.studios.fresh_ink.index");
				router
					.get("/studios/:studio/artists/:artist/reviews", [
						controllers.Discover,
						"studioArtistReviews",
					])
					.where("studio", STORED_SLUG)
					.where("artist", ARTIST_SLUG)
					.as("api.v1.discover.studios.artists.reviews.index");
				router
					.get("/studios/:studio/artists/:artist/fresh-ink", [
						controllers.Discover,
						"studioArtistFreshInk",
					])
					.where("studio", STORED_SLUG)
					.where("artist", ARTIST_SLUG)
					.as("api.v1.discover.studios.artists.fresh_ink.index");
				router
					.get("/artists", [controllers.Discover, "artists"])
					.as("api.v1.discover.artists.index");
				// An independent artist, by their business's slug.
				router
					.get("/artists/:artist", [controllers.Discover, "independentArtist"])
					.where("artist", STORED_SLUG)
					.as("api.v1.discover.artists.show");
				router
					.get("/artists/:artist/reviews", [
						controllers.Discover,
						"independentArtistReviews",
					])
					.where("artist", STORED_SLUG)
					.as("api.v1.discover.artists.reviews.index");
				router
					.get("/artists/:artist/fresh-ink", [
						controllers.Discover,
						"independentArtistFreshInk",
					])
					.where("artist", STORED_SLUG)
					.as("api.v1.discover.artists.fresh_ink.index");
				// Slice 4: the global Fresh ink feed.
				router
					.get("/fresh-ink", [controllers.Discover, "freshInk"])
					.as("api.v1.discover.fresh_ink.index");
				router
					.get("/tattoos", [controllers.Discover, "tattoos"])
					.as("api.v1.discover.tattoos.index");
				router
					.get("/tattoos/:tattoo", [controllers.Discover, "tattoo"])
					.where("tattoo", router.matchers.uuid())
					.as("api.v1.discover.tattoos.show");
				router
					.get("/styles", [controllers.Discover, "styles"])
					.as("api.v1.discover.styles.index");
				router
					.get("/locations", [controllers.Discover, "locations"])
					.as("api.v1.discover.locations.index");
				// D10: the sitemap lists (identifiers only, keyset-paged by id).
				router
					.get("/sitemap/:kind", [controllers.Discover, "sitemap"])
					.where("kind", /^(studios|artists|tattoos)$/)
					.as("api.v1.discover.sitemap.index");
			})
			.prefix("/discover")
			.use([
				middleware.apiLimit({ name: "discoverReads" }),
				middleware.publicCache({ maxAge: 60, staleWhileRevalidate: 60 }),
			]);

		/**
		 * One tenant's public data. The tenant is the path's slug, current or
		 * old, matched exactly; handlers run in its database context. Every
		 * route here needs a case in tests/isolation/public_cases.ts (a test
		 * checks).
		 */
		router
			.group(() => {
				router
					.get("/", [controllers.PublicStudio, "show"])
					.use(middleware.publicCache())
					.as("api.v1.studio");
				// The studio's visible artists (TAT-44). A slug of the wrong shape
				// (uppercase, a dot, one character) is the router's 404 without a
				// query; hidden and deleted artists are the handler's 404.
				router
					.get("/artists", [controllers.PublicArtists, "index"])
					.use(middleware.publicCache())
					.as("api.v1.artists.index");
				router
					.get("/artists/:artist", [controllers.PublicArtists, "show"])
					.where("artist", ARTIST_SLUG)
					.use(middleware.publicCache())
					.as("api.v1.artists.show");
				// The studio's gallery (TAT-126): every visible artist's photos
				// (a closed artist's too), newest first, a page at a time. Only the
				// query string is read; a refused parameter or cursor is the 422
				// validation_failed, and an artist or style that matches nothing is
				// an empty page. And one photo: a hidden or deleted artist's, a
				// removed photo, an unknown id and another studio's are the
				// handler's 404; an id that is not a UUID is the router's, without a
				// query.
				router
					.get("/work", [controllers.PublicWork, "index"])
					.use(middleware.publicCache())
					.as("api.v1.work.index");
				router
					.get("/work/:photo", [controllers.PublicWork, "show"])
					.where("photo", router.matchers.uuid())
					.use(middleware.publicCache())
					.as("api.v1.work.show");
				// The studio's flash (TAT-129): every shown design of every visible
				// artist (a closed artist's too), newest first, a page at a time,
				// like the gallery; and one design. A hidden design, a hidden or
				// deleted artist's and an unknown id are the handler's 404; an id
				// that is not a UUID is the router's, without a query.
				router
					.get("/flash", [controllers.PublicFlash, "index"])
					.use(middleware.publicCache())
					.as("api.v1.flash.index");
				router
					.get("/flash/:design", [controllers.PublicFlash, "show"])
					.where("design", router.matchers.uuid())
					.use(middleware.publicCache())
					.as("api.v1.flash.show");
				// What the studio's page shows of its clients' reviews and Fresh ink
				// (Reviews and Fresh ink, slice 3): what the client allowed there and
				// TattooDrip has not taken down, newest first, a page at a time. Only
				// the query string is read. A shorter stale window than the other reads (60 s, as Discover's):
				// a takedown's text leaves shared caches within 2 minutes.
				router
					.get("/reviews", [controllers.PublicStudioReviews, "index"])
					.use(middleware.publicCache({ maxAge: 60, staleWhileRevalidate: 60 }))
					.as("api.v1.reviews.index");
				router
					.get("/fresh-ink", [controllers.PublicStudioReviews, "freshInk"])
					.use(middleware.publicCache({ maxAge: 60, staleWhileRevalidate: 60 }))
					.as("api.v1.fresh_ink.index");
				// The intake (TAT-51). intakeGuard counts the address, checks the
				// bot challenge and counts the studio before its multipart body is
				// read (TAT-55); the controller does the honeypot and the phone count.
				// POST stays no-store.
				router
					.post("/inquiries", [controllers.PublicInquiries, "store"])
					.use(middleware.intakeGuard())
					.as("api.v1.inquiries.store");
				// A request's status through its private link: the token rides in
				// the X-Inquiry-Token header, never the URL. Rate-limited per address
				// and per token; never cached.
				router
					.get("/inquiry-status", [controllers.PublicInquiryStatus, "show"])
					.use(middleware.inquiryStatusGuard())
					.as("api.v1.inquiry_status.show");
				// The deposit page through a link's token (TAT-65): 43 base64url
				// characters, anything else is the router's 404 without a query.
				// Rate-limited per address and per token; never cached.
				router
					.get("/deposits/:token", [controllers.PublicDeposits, "show"])
					.where("token", DEPOSIT_TOKEN)
					.use(middleware.depositThrottle())
					.as("api.v1.deposits.show");
				router
					.post("/deposits/:token", [controllers.PublicDeposits, "store"])
					.where("token", DEPOSIT_TOKEN)
					.use(middleware.depositThrottle())
					.as("api.v1.deposits.store");
				// Paying the deposit online (startDepositCheckout): no body is
				// read; the amount is the API's own.
				router
					.post("/deposits/:token/checkout", [
						controllers.PublicDeposits,
						"checkout",
					])
					.where("token", DEPOSIT_TOKEN)
					.use(middleware.depositThrottle())
					.as("api.v1.deposits.checkout");
				// The client's review page (Reviews and Fresh ink, slice 1). The
				// link's token rides in the X-Review-Token header, never the URL.
				// reviewGuard counts per address and per token. Never cached.
				router
					.group(() => {
						router
							.get("/", [controllers.PublicReviews, "show"])
							.as("api.v1.review.show");
						router
							.put("/", [controllers.PublicReviews, "update"])
							.as("api.v1.review.update");
						router
							.delete("/review", [controllers.PublicReviews, "destroyReview"])
							.as("api.v1.review.review.destroy");
						router
							.delete("/post", [controllers.PublicReviews, "destroyPost"])
							.as("api.v1.review.post.destroy");
						router
							.put("/post/order", [controllers.PublicReviews, "reorder"])
							.as("api.v1.review.post.order");
						router
							.post("/photos", [controllers.PublicReviews, "storePhoto"])
							.as("api.v1.review.photos.store");
						router
							.post("/videos/sign", [controllers.PublicReviews, "signVideo"])
							.as("api.v1.review.videos.sign");
						// The local disk's stand-in for R2's presigned PUT: never
						// registered in production (the handler refuses there too).
						if (!app.inProduction) {
							router
								.put("/videos/stage", [controllers.PublicReviews, "stageVideo"])
								.as("api.v1.review.videos.stage");
						}
						router
							.post("/videos", [controllers.PublicReviews, "storeVideo"])
							.as("api.v1.review.videos.store");
						router
							.delete("/media/:media", [
								controllers.PublicReviews,
								"destroyMedia",
							])
							.where("media", router.matchers.uuid())
							.as("api.v1.review.media.destroy");
					})
					.prefix("/review")
					.use(middleware.reviewGuard());
			})
			.prefix("/tenants/:tenant")
			.use([
				middleware.publicTenant(),
				middleware.apiLimit({ name: "tenantReads" }),
			]);
	})
	.prefix("/api/v1")
	.use(middleware.publicApi());

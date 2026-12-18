import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'drive.public.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'drive.private.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'new_account.sent': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'password_reset.create': { paramsTuple?: []; params?: {} }
    'password_reset.store': { paramsTuple?: []; params?: {} }
    'password_reset.sent': { paramsTuple?: []; params?: {} }
    'password_reset.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'password_reset.edit': { paramsTuple?: []; params?: {} }
    'password_reset.update': { paramsTuple?: []; params?: {} }
    'tenant.dashboard': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.import': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.lots.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.movement': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.tracking': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.lots.expiry': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.archive': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.restore': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.transactions.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.transactions.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.transactions.sync': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.today': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.profile': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.profile.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.slug.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.cover.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.cover.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.look': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.look.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.logo.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.logo.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.logo.tile.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.online_payments': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.online_payments.connect': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.online_payments.disconnect': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.subscribe': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.cancel': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.change_plan': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.sync': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.pay': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.deposits.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.payments.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.payments.move': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.payments.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.messages': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.messages.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.good_to_know': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.good_to_know.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.hours.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.closed_days.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.closed_days.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.faq_policies': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.faq_policies.faq.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.faq_policies.policies.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members.invitations.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members.invitations.renew': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.invitations.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.role.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.inventory.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.discover': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover.preview': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover.place.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover.listing.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover.listing.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.mine': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.archive': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.restore': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.discover.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.order': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.ungroup': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.videos.sign': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.videos.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.videos.stage': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.claim.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.references.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inbox.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.accept': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.decline': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.contacted.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.clients.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.quotes.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.quotes.accept': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.price.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.moves.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.notes.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.contacted.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.artist.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.finish.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.complete.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.sessions.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.deposit_link.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.payments.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.refunds.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.deposit_outcome.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.review_link.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.review_link.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.reviews.posts.approve': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.posts.decline': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.posts.unpublish': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.reply.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.reply.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.report.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.verify': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.reject': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.reverse': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.proof.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.sessions.outcome': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.sessions.move': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.calendar.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.portfolio': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.portfolio.bulk': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.history': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.generate': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.status': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.retry': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.select': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.download': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.alerts.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.alerts.read': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.alerts.open': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'email_verification.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'email_verification.show': { paramsTuple?: []; params?: {} }
    'email_verification.confirm': { paramsTuple?: []; params?: {} }
    'invitations.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'invitations.show': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'email_verification.notice': { paramsTuple?: []; params?: {} }
    'email_verification.resend': { paramsTuple?: []; params?: {} }
    'onboarding.create': { paramsTuple?: []; params?: {} }
    'onboarding.store': { paramsTuple?: []; params?: {} }
    'invitations.accept': { paramsTuple?: []; params?: {} }
    'account.show': { paramsTuple?: []; params?: {} }
    'account.password.update': { paramsTuple?: []; params?: {} }
    'account.sign_out_others': { paramsTuple?: []; params?: {} }
    'admin.index': { paramsTuple?: []; params?: {} }
    'admin.studios': { paramsTuple?: []; params?: {} }
    'admin.studios.show': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.discover.suspend': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.discover.restore': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.photos.suspend': { paramsTuple: [ParamValue,ParamValue]; params: {'slug': ParamValue,'photo': ParamValue} }
    'admin.studios.photos.restore': { paramsTuple: [ParamValue,ParamValue]; params: {'slug': ParamValue,'photo': ParamValue} }
    'admin.studios.pilot.grant': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.pilot.end': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.reports': { paramsTuple?: []; params?: {} }
    'admin.reviews.takedown': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.dismiss': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.reply.takedown': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.reply.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts.takedown': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.metrics': { paramsTuple?: []; params?: {} }
    'admin.accounts': { paramsTuple?: []; params?: {} }
    'admin.accounts.verify': { paramsTuple?: []; params?: {} }
    'admin.billing': { paramsTuple?: []; params?: {} }
    'admin.billing.end_access': { paramsTuple?: []; params?: {} }
    'admin.payments': { paramsTuple?: []; params?: {} }
    'admin.payments.review': { paramsTuple?: []; params?: {} }
    'api.v1.webhooks.platform': { paramsTuple?: []; params?: {} }
    'api.v1.webhooks.studio': { paramsTuple: [ParamValue]; params: {'key': ParamValue} }
    'api.v1.styles.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.studios.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.studios.show': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.show': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.studios.reviews.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.reviews.index': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.studios.artists.fresh_ink.index': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.artists.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.artists.show': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.artists.reviews.index': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.artists.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.fresh_ink.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.tattoos.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.tattoos.show': { paramsTuple: [ParamValue]; params: {'tattoo': ParamValue} }
    'api.v1.discover.styles.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.locations.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.sitemap.index': { paramsTuple: [ParamValue]; params: {'kind': ParamValue} }
    'api.v1.studio': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.artists.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.artists.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'artist': ParamValue} }
    'api.v1.work.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.work.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'photo': ParamValue} }
    'api.v1.flash.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.flash.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'design': ParamValue} }
    'api.v1.reviews.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.inquiries.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.inquiry_status.show': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.deposits.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.deposits.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.deposits.checkout': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.review.show': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.review.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.post.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.post.order': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.photos.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.videos.sign': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.videos.stage': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.videos.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.media.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'media': ParamValue} }
  }
  GET: {
    'drive.public.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'drive.private.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.sent': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'password_reset.create': { paramsTuple?: []; params?: {} }
    'password_reset.sent': { paramsTuple?: []; params?: {} }
    'password_reset.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'password_reset.edit': { paramsTuple?: []; params?: {} }
    'tenant.dashboard': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.lots.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.transactions.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.transactions.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.today': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.profile': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.look': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.online_payments': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.messages': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.good_to_know': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.faq_policies': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover.preview': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.mine': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inbox.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.clients.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.calendar.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.portfolio': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.history': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.status': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.download': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.alerts.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'email_verification.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'email_verification.show': { paramsTuple?: []; params?: {} }
    'invitations.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'invitations.show': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'email_verification.notice': { paramsTuple?: []; params?: {} }
    'onboarding.create': { paramsTuple?: []; params?: {} }
    'account.show': { paramsTuple?: []; params?: {} }
    'admin.index': { paramsTuple?: []; params?: {} }
    'admin.studios': { paramsTuple?: []; params?: {} }
    'admin.studios.show': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.reports': { paramsTuple?: []; params?: {} }
    'admin.metrics': { paramsTuple?: []; params?: {} }
    'admin.accounts': { paramsTuple?: []; params?: {} }
    'admin.billing': { paramsTuple?: []; params?: {} }
    'admin.payments': { paramsTuple?: []; params?: {} }
    'api.v1.styles.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.studios.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.studios.show': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.show': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.studios.reviews.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.reviews.index': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.studios.artists.fresh_ink.index': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.artists.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.artists.show': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.artists.reviews.index': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.artists.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.fresh_ink.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.tattoos.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.tattoos.show': { paramsTuple: [ParamValue]; params: {'tattoo': ParamValue} }
    'api.v1.discover.styles.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.locations.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.sitemap.index': { paramsTuple: [ParamValue]; params: {'kind': ParamValue} }
    'api.v1.studio': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.artists.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.artists.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'artist': ParamValue} }
    'api.v1.work.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.work.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'photo': ParamValue} }
    'api.v1.flash.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.flash.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'design': ParamValue} }
    'api.v1.reviews.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.inquiry_status.show': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.deposits.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.review.show': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
  }
  HEAD: {
    'drive.public.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'drive.private.serve': { paramsTuple: [...ParamValue[]]; params: {'*': ParamValue[]} }
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.sent': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'password_reset.create': { paramsTuple?: []; params?: {} }
    'password_reset.sent': { paramsTuple?: []; params?: {} }
    'password_reset.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'password_reset.edit': { paramsTuple?: []; params?: {} }
    'tenant.dashboard': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.lots.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.transactions.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.transactions.export': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.today': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.profile': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.look': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.online_payments': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.messages': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.good_to_know': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.faq_policies': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.discover.preview': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.mine': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inbox.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.clients.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.edit': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.create': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.calendar.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.portfolio': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.history': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.status': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.download': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.alerts.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'email_verification.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'email_verification.show': { paramsTuple?: []; params?: {} }
    'invitations.link': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'invitations.show': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'email_verification.notice': { paramsTuple?: []; params?: {} }
    'onboarding.create': { paramsTuple?: []; params?: {} }
    'account.show': { paramsTuple?: []; params?: {} }
    'admin.index': { paramsTuple?: []; params?: {} }
    'admin.studios': { paramsTuple?: []; params?: {} }
    'admin.studios.show': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.reports': { paramsTuple?: []; params?: {} }
    'admin.metrics': { paramsTuple?: []; params?: {} }
    'admin.accounts': { paramsTuple?: []; params?: {} }
    'admin.billing': { paramsTuple?: []; params?: {} }
    'admin.payments': { paramsTuple?: []; params?: {} }
    'api.v1.styles.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.studios.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.studios.show': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.show': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.studios.reviews.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'studio': ParamValue} }
    'api.v1.discover.studios.artists.reviews.index': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.studios.artists.fresh_ink.index': { paramsTuple: [ParamValue,ParamValue]; params: {'studio': ParamValue,'artist': ParamValue} }
    'api.v1.discover.artists.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.artists.show': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.artists.reviews.index': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.artists.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'artist': ParamValue} }
    'api.v1.discover.fresh_ink.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.tattoos.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.tattoos.show': { paramsTuple: [ParamValue]; params: {'tattoo': ParamValue} }
    'api.v1.discover.styles.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.locations.index': { paramsTuple?: []; params?: {} }
    'api.v1.discover.sitemap.index': { paramsTuple: [ParamValue]; params: {'kind': ParamValue} }
    'api.v1.studio': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.artists.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.artists.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'artist': ParamValue} }
    'api.v1.work.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.work.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'photo': ParamValue} }
    'api.v1.flash.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.flash.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'design': ParamValue} }
    'api.v1.reviews.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.fresh_ink.index': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.inquiry_status.show': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.deposits.show': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.review.show': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
  }
  POST: {
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'password_reset.store': { paramsTuple?: []; params?: {} }
    'password_reset.update': { paramsTuple?: []; params?: {} }
    'tenant.inventory.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.import': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.inventory.movement': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.restore': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.transactions.sync': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.online_payments.connect': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.subscribe': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.cancel': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.change_plan': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.sync': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.billing.pay': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.payments.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.move': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.closed_days.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members.invitations.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members.invitations.renew': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.discover.listing.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.archive': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.restore': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.ungroup': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.videos.sign': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.videos.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.accept': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.decline': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inbox.contacted.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.projects.quotes.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.quotes.accept': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.price.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.moves.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.contacted.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.finish.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.complete.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.sessions.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.deposit_link.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.payments.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.refunds.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.deposit_outcome.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.review_link.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.posts.approve': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.posts.decline': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.posts.unpublish': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.report.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.verify': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.reject': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.reverse': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.sessions.outcome': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.sessions.move': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.portfolio.bulk': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.design_lab.generate': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.retry': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.select': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.alerts.read': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.alerts.open': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'email_verification.confirm': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'email_verification.resend': { paramsTuple?: []; params?: {} }
    'onboarding.store': { paramsTuple?: []; params?: {} }
    'invitations.accept': { paramsTuple?: []; params?: {} }
    'account.sign_out_others': { paramsTuple?: []; params?: {} }
    'admin.studios.discover.suspend': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.discover.restore': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.photos.suspend': { paramsTuple: [ParamValue,ParamValue]; params: {'slug': ParamValue,'photo': ParamValue} }
    'admin.studios.photos.restore': { paramsTuple: [ParamValue,ParamValue]; params: {'slug': ParamValue,'photo': ParamValue} }
    'admin.studios.pilot.grant': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.studios.pilot.end': { paramsTuple: [ParamValue]; params: {'slug': ParamValue} }
    'admin.reviews.takedown': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.dismiss': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.reply.takedown': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.reviews.reply.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts.takedown': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.posts.restore': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.accounts.verify': { paramsTuple?: []; params?: {} }
    'admin.billing.end_access': { paramsTuple?: []; params?: {} }
    'admin.payments.review': { paramsTuple?: []; params?: {} }
    'api.v1.webhooks.platform': { paramsTuple?: []; params?: {} }
    'api.v1.webhooks.studio': { paramsTuple: [ParamValue]; params: {'key': ParamValue} }
    'api.v1.inquiries.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.deposits.store': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.deposits.checkout': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'token': ParamValue} }
    'api.v1.review.photos.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.videos.sign': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.videos.store': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
  }
  PUT: {
    'tenant.inventory.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.tracking': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.inventory.lots.expiry': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.profile.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.slug.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.cover.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.look.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.logo.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.logo.tile.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.deposits.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.messages.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.good_to_know.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.hours.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.faq_policies.faq.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.faq_policies.policies.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.members.role.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.inventory.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.discover.place.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.discover.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.order': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.videos.stage': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.claim.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.clients.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.notes.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.artist.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.reply.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.assets.update': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'account.password.update': { paramsTuple?: []; params?: {} }
    'api.v1.review.update': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.post.order': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.videos.stage': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
  }
  DELETE: {
    'tenant.inventory.archive': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.cover.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.logo.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.online_payments.disconnect': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.settings.payments.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.closed_days.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.invitations.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.members.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.settings.discover.listing.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'tenant.artists.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.photos.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.artists.flash.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.references.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.projects.review_link.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.reviews.reply.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.payments.proof.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'tenant.design_lab.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'id': ParamValue} }
    'api.v1.review.review.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.post.destroy': { paramsTuple: [ParamValue]; params: {'tenant': ParamValue} }
    'api.v1.review.media.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'tenant': ParamValue,'media': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}
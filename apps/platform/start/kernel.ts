/*
|--------------------------------------------------------------------------
| HTTP kernel file
|--------------------------------------------------------------------------
|
| The HTTP kernel file is used to register the middleware with the server
| or the router.
|
*/

import router from "@adonisjs/core/services/router";
import server from "@adonisjs/core/services/server";

/**
 * The error handler is used to convert an exception
 * to a HTTP response.
 */
server.errorHandler(() => import("#exceptions/handler"));

/**
 * The server middleware stack runs middleware on all the HTTP
 * requests, even if there is no route registered for
 * the request URL.
 */
server.use([
	() => import("#middleware/container_bindings_middleware"),
	// On the API's own host and Discover's, only /api answers (Discover D01);
	// before static files, so no page or file is served there either.
	() => import("#middleware/api_host_middleware"),
	() => import("@adonisjs/static/static_middleware"),
	() => import("@adonisjs/cors/cors_middleware"),
	() => import("@adonisjs/vite/vite_middleware"),
	() => import("#middleware/inertia_middleware"),
]);

/**
 * The router middleware stack runs middleware on all the HTTP
 * requests with a registered route.
 */
router.use([
	// The public API's per-caller limits, before any body is read (TAT-38).
	() => import("#middleware/public_gate_middleware"),
	// The package's body parser, except on the payment webhooks, whose
	// handler reads the raw body for its signature check.
	() => import("#middleware/body_parser_middleware"),
	// The session and shield (CSRF) skip the public API, which is stateless
	// and cookieless (TAT-32).
	() => import("#middleware/web_session_middleware"),
	() => import("#middleware/web_shield_middleware"),
	() => import("@adonisjs/auth/initialize_auth_middleware"),
	() => import("#middleware/silent_auth_middleware"),
	// Reads a signed-in dashboard request's multipart body; the parser reads
	// none itself (TAT-38).
	() => import("#middleware/web_multipart_middleware"),
]);

/**
 * Named middleware collection must be explicitly assigned to
 * the routes or the routes group.
 */
export const middleware = router.named({
	guest: () => import("#middleware/guest_middleware"),
	auth: () => import("#middleware/auth_middleware"),
	dbContext: () => import("#middleware/db_context_middleware"),
	tenant: () => import("#middleware/tenant_middleware"),
	role: () => import("#middleware/role_middleware"),
	packages: () => import("#middleware/package_middleware"),
	publicApi: () => import("#middleware/public_api_middleware"),
	publicTenant: () => import("#middleware/public_tenant_middleware"),
	publicCache: () => import("#middleware/public_cache_middleware"),
	depositThrottle: () => import("#middleware/deposit_throttle_middleware"),
	apiLimit: () => import("#middleware/api_limit_middleware"),
	intakeGuard: () => import("#middleware/intake_guard_middleware"),
	inquiryStatusGuard: () =>
		import("#middleware/inquiry_status_guard_middleware"),
	reviewGuard: () => import("#middleware/review_guard_middleware"),
	verifiedEmail: () => import("#middleware/verified_email_middleware"),
	platformAdmin: () => import("#middleware/platform_admin_middleware"),
});

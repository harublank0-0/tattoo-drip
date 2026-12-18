import { BaseSchema } from "@adonisjs/lucid/schema";
import {
	disableTenantRls,
	enableTenantRls,
	tenantReference,
} from "#database/helpers/tenant_rls";

/**
 * Inquiry links: one per inquiry the public intake took, the bearer link to
 * its private status page. Only `token_hash`, the token's SHA-256 in hex, is
 * stored: the client gets the token once, in the intake's answer, and nobody
 * shows it again, so unlike a deposit or review link there is no nonce to
 * rebuild it from. Not soft-deleted: a credential, not a record. A link dies
 * at `expires_at`, and with its inquiry (deleted or anonymised), which the
 * status page reads live.
 */
export default class extends BaseSchema {
	protected tableName = "inquiry_links";

	async up() {
		this.schema.createTable(this.tableName, (table) => {
			table.uuid("id").primary().defaultTo(this.raw("uuidv7()"));
			table
				.uuid("tenant_id")
				.notNullable()
				.references("id")
				.inTable("tenants")
				.onDelete("CASCADE");
			table.uuid("inquiry_id").notNullable();
			table.string("token_hash", 64).notNullable();
			table.timestamp("expires_at", { useTz: true }).notNullable();
			table.timestamp("created_at", { useTz: true }).notNullable();

			tenantReference(table, "inquiry_id", "inquiries");
			// Also the tenant_id and the inquiry key's index.
			table.unique(["tenant_id", "inquiry_id"]);
			// Global: a request is looked up by the hash (and its path's tenant).
			table.unique(["token_hash"]);
		});
		this.schema.raw(
			"alter table inquiry_links add constraint inquiry_links_token_hash_format check (token_hash ~ '^[0-9a-f]{64}$')",
		);
		for (const sql of enableTenantRls(this.tableName)) this.schema.raw(sql);
	}

	async down() {
		for (const sql of disableTenantRls(this.tableName)) this.schema.raw(sql);
		this.schema.dropTable(this.tableName);
	}
}

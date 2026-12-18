import { BaseSchema } from "@adonisjs/lucid/schema";

/**
 * The price a flash design was listed at when a client asked for it, in
 * paisa: what the first quote's form starts from. Copied, not read through
 * `flash_design_id`, because the studio may change the listing later and an
 * earlier request keeps the price its client saw. Null for a general request
 * and for a design with no listed price.
 *
 * inquiries_guard_update freezes every column it does not name, so it is set
 * once, when the inquiry is created. Older requests stay null: the price they
 * were made at is not known.
 */
export default class extends BaseSchema {
	protected tableName = "inquiries";

	async up() {
		this.schema.alterTable(this.tableName, (table) => {
			table.integer("flash_price").nullable();
		});
		this.schema.raw(
			"alter table inquiries add constraint inquiries_flash_price_of_design check (flash_price is null or (flash_price > 0 and flash_design_id is not null))",
		);
	}

	async down() {
		this.schema.raw(
			"alter table inquiries drop constraint inquiries_flash_price_of_design",
		);
		this.schema.alterTable(this.tableName, (table) => {
			table.dropColumn("flash_price");
		});
	}
}

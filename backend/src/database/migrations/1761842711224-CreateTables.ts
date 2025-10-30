import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTables1761842711224 implements MigrationInterface {
    name = 'CreateTables1761842711224'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "categories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(100) NOT NULL, CONSTRAINT "UQ_8b0be371d28245da6e4f4b61878" UNIQUE ("name"), CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "notes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(255) NOT NULL, "content" text NOT NULL, "archived" boolean NOT NULL DEFAULT false, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_af6206538ea96c4e77e9f400c3d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "notes_categories" ("note_id" uuid NOT NULL, "category_id" uuid NOT NULL, CONSTRAINT "PK_4efb0cb505df630b01e9448ef8b" PRIMARY KEY ("note_id", "category_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_4d25124e8352d253c0d5914cc6" ON "notes_categories" ("note_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_1a108020ac700b9663b82a0dc7" ON "notes_categories" ("category_id") `);
        await queryRunner.query(`ALTER TABLE "notes_categories" ADD CONSTRAINT "FK_4d25124e8352d253c0d5914cc62" FOREIGN KEY ("note_id") REFERENCES "notes"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "notes_categories" ADD CONSTRAINT "FK_1a108020ac700b9663b82a0dc71" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "notes_categories" DROP CONSTRAINT "FK_1a108020ac700b9663b82a0dc71"`);
        await queryRunner.query(`ALTER TABLE "notes_categories" DROP CONSTRAINT "FK_4d25124e8352d253c0d5914cc62"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_1a108020ac700b9663b82a0dc7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4d25124e8352d253c0d5914cc6"`);
        await queryRunner.query(`DROP TABLE "notes_categories"`);
        await queryRunner.query(`DROP TABLE "notes"`);
        await queryRunner.query(`DROP TABLE "categories"`);
    }

}

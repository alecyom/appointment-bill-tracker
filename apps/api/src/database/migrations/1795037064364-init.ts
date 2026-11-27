import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1795037064364 implements MigrationInterface {
    name = 'Init1795037064364'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "appointment" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" character varying NOT NULL, "title" character varying NOT NULL, "startsAt" TIMESTAMP WITH TIME ZONE NOT NULL, "endsAt" TIMESTAMP WITH TIME ZONE, "location" character varying, "travelMinutes" integer NOT NULL DEFAULT '30', "rrule" character varying, CONSTRAINT "PK_e8be1a53027415e709ce8a2db74" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_74e293720e7974991c4d3a4b56" ON "appointment"  ("userId", "startsAt") `);
        await queryRunner.query(`CREATE TYPE "public"."bill_status_enum" AS ENUM('pending', 'paid', 'overdue', 'skipped')`);
        await queryRunner.query(`CREATE TABLE "bill" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" character varying NOT NULL, "payee" character varying NOT NULL, "amountCents" integer NOT NULL, "currency" character varying(3) NOT NULL DEFAULT 'USD', "dueDate" date NOT NULL, "status" "public"."bill_status_enum" NOT NULL DEFAULT 'pending', "autopay" boolean NOT NULL DEFAULT false, "rrule" character varying, "paidAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_683b47912b8b30fe71d1fa22199" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_894ef69874aeba6d15de536631" ON "bill"  ("userId", "dueDate", "status") `);
        await queryRunner.query(`CREATE TABLE "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "passwordHash" character varying NOT NULL, "timezone" character varying NOT NULL DEFAULT 'UTC', "quietHoursStart" TIME NOT NULL DEFAULT '22:00', "quietHoursEnd" TIME NOT NULL DEFAULT '07:00', "channelPrefs" jsonb NOT NULL DEFAULT '{}', CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."reminder_targettype_enum" AS ENUM('appointment', 'bill')`);
        await queryRunner.query(`CREATE TYPE "public"."reminder_status_enum" AS ENUM('scheduled', 'sent', 'snoozed', 'cancelled')`);
        await queryRunner.query(`CREATE TABLE "reminder" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" character varying NOT NULL, "targetType" "public"."reminder_targettype_enum" NOT NULL, "targetId" character varying NOT NULL, "fireAt" TIMESTAMP WITH TIME ZONE NOT NULL, "status" "public"."reminder_status_enum" NOT NULL DEFAULT 'scheduled', "channel" character varying NOT NULL, "escalationLevel" integer NOT NULL DEFAULT '0', "dedupeKey" character varying NOT NULL, CONSTRAINT "UQ_5360f891c9207afd14e416cb019" UNIQUE ("dedupeKey"), CONSTRAINT "PK_9ec029d17cb8dece186b9221ede" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_8555c10cfcd9b4fa858e40b10e" ON "reminder"  ("status", "fireAt") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_8555c10cfcd9b4fa858e40b10e"`);
        await queryRunner.query(`DROP TABLE "reminder"`);
        await queryRunner.query(`DROP TYPE "public"."reminder_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."reminder_targettype_enum"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_894ef69874aeba6d15de536631"`);
        await queryRunner.query(`DROP TABLE "bill"`);
        await queryRunner.query(`DROP TYPE "public"."bill_status_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_74e293720e7974991c4d3a4b56"`);
        await queryRunner.query(`DROP TABLE "appointment"`);
    }

}

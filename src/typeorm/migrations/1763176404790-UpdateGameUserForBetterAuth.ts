import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateGameUserForBetterAuth1763176404790 implements MigrationInterface {
    name = 'UpdateGameUserForBetterAuth1763176404790'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD \`id\` varchar(191) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD PRIMARY KEY (\`id_user\`, \`id\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD \`name\` varchar(191) NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD \`emailVerified\` timestamp NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD \`image\` varchar(191) NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD PRIMARY KEY (\`id\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP COLUMN \`id_user\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD \`id_user\` int NOT NULL AUTO_INCREMENT`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD PRIMARY KEY (\`id\`, \`id_user\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`user_group\` \`user_group\` int(3) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`user_name\` \`user_name\` varchar(15) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD UNIQUE INDEX \`IDX_6950fd31b3ec623507f9b5df9a\` (\`user_name\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`user_password\` \`user_password\` varchar(50) NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`enc_pass\` \`enc_pass\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`email\` \`email\` varchar(50) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD UNIQUE INDEX \`IDX_4713be2c5ef4031a7323757bfa\` (\`email\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`last_server\` \`last_server\` int(3) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`join_date\` \`join_date\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`external_type\` \`external_type\` varchar(16) NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`external_id\` \`external_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`rech_code\` \`rech_code\` varchar(16) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`rech_code\` \`rech_code\` varchar(16) CHARACTER SET "latin1" COLLATE "latin1_swedish_ci" NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`external_id\` \`external_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`external_type\` \`external_type\` varchar(16) CHARACTER SET "latin1" COLLATE "latin1_swedish_ci" NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`join_date\` \`join_date\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP()`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`last_server\` \`last_server\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP INDEX \`IDX_4713be2c5ef4031a7323757bfa\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`email\` \`email\` varchar(50) CHARACTER SET "latin1" COLLATE "latin1_swedish_ci" NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`enc_pass\` \`enc_pass\` varchar(255) CHARACTER SET "latin1" COLLATE "latin1_swedish_ci" NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`user_password\` \`user_password\` varchar(50) CHARACTER SET "latin1" COLLATE "latin1_swedish_ci" NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP INDEX \`IDX_6950fd31b3ec623507f9b5df9a\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`user_name\` \`user_name\` varchar(15) CHARACTER SET "latin1" COLLATE "latin1_swedish_ci" NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` CHANGE \`user_group\` \`user_group\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD PRIMARY KEY (\`id\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP COLUMN \`id_user\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD \`id_user\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD PRIMARY KEY (\`id_user\`, \`id\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP COLUMN \`image\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP COLUMN \`emailVerified\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP COLUMN \`name\``);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`game_user\` ADD PRIMARY KEY (\`id_user\`)`);
        await queryRunner.query(`ALTER TABLE \`game_user\` DROP COLUMN \`id\``);
    }

}

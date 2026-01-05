DROP SCHEMA IF EXISTS utopia_platform CASCADE;

CREATE SCHEMA utopia_platform;

CREATE TABLE "utopia_platform"."migrations"
(
    "id"        SERIAL            NOT NULL,
    "timestamp" bigint            NOT NULL,
    "name"      character varying NOT NULL,
    CONSTRAINT "PK_8c82d7f526340ab734260ea46be" PRIMARY KEY ("id")
)
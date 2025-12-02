/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./utils/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
        url: 'postgresql://neondb_owner:npg_1IKbuQhSgn9D@ep-mute-poetry-a1hb46zb-pooler.ap-southeast-1.aws.neon.tech/ai-interviewer-mocker?sslmode=require&channel_binding=require',
    }
};
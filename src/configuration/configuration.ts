import * as Joi from 'joi';

export default () => ({
    // Server
    nodeEnv: process.env.NODE_ENV,
    port: parseInt(process.env.PORT || '3000', 10),
    apiPrefix: process.env.API_PREFIX || 'api',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',

    // Database
    database: {
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: process.env.DB_SSL === 'true',
        maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS || '10', 10),
        connectionTimeout: parseInt(process.env.DB_CONNECTION_TIMEOUT || '10000', 10)
    },

    // Redis
    redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD,
        db: parseInt(process.env.REDIS_DB || '0', 10),
        keyPrefix: process.env.REDIS_KEY_PREFIX || 'dating-app:'
    },

    // JWT
    jwt: {
        accessSecret: process.env.JWT_ACCESS_SECRET,
        refreshSecret: process.env.JWT_REFRESH_SECRET,
        accessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
        refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
        issuer: process.env.JWT_ISSUER || 'dating-appc-client'
    },

    // Security
    security: {
        bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS || '12', 10),
        maxLoginAttempts: parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5', 10),
        lockoutDuration: parseInt(process.env.LOCKOUT_DURATION || '900000', 10),
        sessionInactivityTimeout: parseInt(process.env.SESSION_INACTIVITY || '86400000', 10),
        mfaRequired: process.env.MFA_REQUIRED === 'true',
        requiredEmailVerification: process.env.REQUIRE_EMAIL_VERIFICATION === 'true'
    },

    // Rate Limiting
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || '900000', 10),
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
        loginWindowMs: parseInt(process.env.LOGIN_RATE_LIMIT_WINDOW || '3600000', 10),
        loginMaxAttempts: parseInt(process.env.LOGIN_RATE_LIMIT_MAX || '5', 10)
    },

    // Email
    email: {
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        },
        from: process.env.EMAIL_FROM || '"Dating App" <noreply@datingapp.com>',
        templatesDir: process.env.EMAIL_TEMPLATES_DIR || 'src/mail/templates'
    },

    // SMS (Twilio)
    sms: {
        accountSid: process.env.TWILIO_ACCOUNT_SID,
        authToken: process.env.TWILIO_AUTH_TOKEN,
        fromNumber: process.env.TWILIO_FROM_NUMBER
    },

    // Audit
    audit: {
        logToConsole: process.env.AUDIT_LOG_CONSOLE === 'true',
        logToFile: process.env.AUDIT_LOG_FILE === 'true',
        logToElastic: process.env.AUDIT_LOG_ELASTIC === 'true',
        elasticHost: process.env.ELASTIC_HOST,
        retentionDays: parseInt(process.env.AUDIT_RETENTION_DAYS || '90', 10)
    }
});

export const validationSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').required(),
    PORT: Joi.number().default(3000),
    DB_HOST: Joi.string().required(),
    DB_PORT: Joi.string().default(5432),
    DB_USERNAME: Joi.string().required(),
    DB_PASSWORD: Joi.string().required(),
    DB_NAME: Joi.string().required(),
    JWT_ACCESS_SECRET: Joi.string().min(32).required(),
    JWT_REFRESH_SECRET: Joi.string().min(32).required(),
    SMTP_HOST: Joi.string().required(),
    SMTP_USER: Joi.string().required(),
    SMTP_PASS: Joi.string().required(),
    REDIS_HOST: Joi.string().required(),
    REDIST_PORT: Joi.number().default(6379)
});
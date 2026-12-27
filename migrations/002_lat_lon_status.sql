ALTER TABLE subscriptions
    ADD COLUMN latitude DOUBLE PRECISION,
    ADD COLUMN longitude DOUBLE PRECISION,
    ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending','active','failed')),
    ADD CONSTRAINT subscription_active
        CHECK (status <> 'active' OR(latitude IS NOT NULL AND longitude IS NOT NULL));

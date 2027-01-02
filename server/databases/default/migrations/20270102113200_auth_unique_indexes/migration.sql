ALTER TABLE `oauth_access_token` ADD `grant_id` text;--> statement-breakpoint
ALTER TABLE `oauth_access_token` ADD `act` text;--> statement-breakpoint
ALTER TABLE `oauth_access_token` ADD `access_token_claims` text;--> statement-breakpoint
ALTER TABLE `oauth_client` ADD `id_token_signed_response_alg` text;--> statement-breakpoint
ALTER TABLE `oauth_client` ADD `sector_identifier` text;--> statement-breakpoint
ALTER TABLE `oauth_client` ADD `expires_at` integer;--> statement-breakpoint
ALTER TABLE `oauth_client` ADD `frontchannel_logout_uri` text;--> statement-breakpoint
ALTER TABLE `oauth_client` ADD `frontchannel_logout_session_required` integer;--> statement-breakpoint
ALTER TABLE `oauth_client` ADD `require_pushed_authorization_requests` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `oauth_refresh_token` ADD `grant_id` text;--> statement-breakpoint
ALTER TABLE `oauth_refresh_token` ADD `acr` text;--> statement-breakpoint
ALTER TABLE `oauth_refresh_token` ADD `amr` text;--> statement-breakpoint
ALTER TABLE `oauth_resource` ADD `access_token_format` text;--> statement-breakpoint
DROP INDEX `member_userId_idx`;--> statement-breakpoint
DROP INDEX `passkey_credentialID_idx`;--> statement-breakpoint
DROP INDEX `oauthClientResource_clientId_idx`;--> statement-breakpoint
CREATE UNIQUE INDEX `account_providerId_accountId_uidx` ON `account` (`provider_id`,`account_id`);--> statement-breakpoint
CREATE INDEX `invitation_inviterId_idx` ON `invitation` (`inviter_id`);--> statement-breakpoint
CREATE INDEX `invitation_email_status_idx` ON `invitation` (`email`,`status`);--> statement-breakpoint
CREATE INDEX `invitation_lower_email_status_expires_idx` ON `invitation` (lower(email),`status`,`expires_at`);--> statement-breakpoint
CREATE INDEX `invitation_org_status_expires_idx` ON `invitation` (`organization_id`,`status`,`expires_at`);--> statement-breakpoint
CREATE UNIQUE INDEX `member_userId_organizationId_uidx` ON `member` (`user_id`,`organization_id`);--> statement-breakpoint
CREATE INDEX `oauthAccessToken_grantId_idx` ON `oauth_access_token` (`grant_id`);--> statement-breakpoint
CREATE INDEX `oauthClient_createdAt_idx` ON `oauth_client` (`created_at`);--> statement-breakpoint
CREATE INDEX `oauthConsent_userId_clientId_idx` ON `oauth_consent` (`user_id`,`client_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `passkey_credentialID_uidx` ON `passkey` (`credential_id`);--> statement-breakpoint
CREATE INDEX `session_expiresAt_idx` ON `session` (`expires_at`);--> statement-breakpoint
CREATE INDEX `session_active_organization_idx` ON `session` (`active_organization_id`) WHERE active_organization_id IS NOT NULL;--> statement-breakpoint
CREATE INDEX `user_createdAt_idx` ON `user` (`created_at`);--> statement-breakpoint
CREATE INDEX `verification_expiresAt_idx` ON `verification` (`expires_at`);
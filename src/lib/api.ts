/**
 * Client Supabase **anon** + JWT session. L’accès aux données repose sur les **RLS** Postgres
 * (`auth.uid()` / `current_app_user_id()`), pas sur ce fichier.
 * Implémentation découpée dans `./api/*` ; ce fichier réexporte la même surface publique.
 */
export { insertAuditEvent, listWorkspaceAuditEvents } from './api/audit'
export {
  STORAGE_BUCKET_ASSETS,
  createSignedAssetUrl,
  deleteStoredAsset,
  isStorageBucketNotFound,
  releaseReplacedAsset,
  uploadImageToStorage,
  userAvatarFolder,
  workspaceLogoFolder,
} from './api/storage'
export { validateImageFile } from './api/storageValidation'
export type { ListOptions } from './api/cache'
export {
  createWorkspace,
  getWorkspace,
  getWorkspaceConsultantMembership,
  listWorkspaces,
  updateWorkspace,
  updateWorkspaceCurrentStep,
} from './api/workspaces'
export type { WorkspaceConsultantLevel } from './api/workspaces'
export { createUser, getWorkspaceUsers, updateUser } from './api/users'
export { invokeRemoveMemberAuthCleanup, removeWorkspaceMember } from './api/members'
export type { RemoveMemberAuthCleanupResult } from './api/members'
export {
  createDirection,
  getRoadmapEligibleProjects,
  getRoadmapEligibleProjectsForDirection,
  getRoadmapEligibleProjectsForRestrictedMember,
  getWorkspaceDirections,
  getWorkspaceDirectionsWithProjects,
  updateDirection,
} from './api/directions'
export {
  createProjet,
  deleteProjet,
  getDirectionProjets,
  getProjet,
  getProjetsForWorkspace,
  setProjetDirectionsContributrices,
  updateProjet,
} from './api/projets'
export {
  createChantier,
  createJalon,
  deleteChantier,
  deleteJalon,
  getChantierJalons,
  getJalonById,
  getJalonRaci,
  getJalonsByChantierIds,
  getNextJalonNumero,
  getProjetChantiers,
  getProjetJalons,
  monthToQuarter,
  normalizeAxeForDb,
  recalculateOrdreSequentielForChantierAxe,
  removeRaci,
  setRaci,
  sortJalonsByAxeAndOrder,
  updateChantier,
  updateChantierAndReparentProject,
  updateJalon,
} from './api/roadmap'
export {
  createInvitation,
  getAcceptedInvitationAwaitingUserRow,
  getLatestAcceptedInvitationForEmail,
  getLatestPendingInvitationForEmail,
  getWorkspaceInvitations,
  markInvitationsAcceptedForWorkspaceEmail,
  readInvitationBootstrap,
  resolveAcceptedInviteeRole,
} from './api/invitations'
export {
  createRoadmapSnapshot,
  getRoadmapSnapshotById,
  listRoadmapSnapshotItems,
  listRoadmapSnapshots,
} from './api/roadmapSnapshots'
export type {
  RoadmapSnapshotCreateResult,
} from './api/roadmapSnapshots'
export {
  getSnapshotValidationState,
  validateSnapshotVersion,
  grantSnapshotValidationWaiver,
} from './api/roadmapValidations'
export type {
  SnapshotValidationDirection,
  SnapshotValidationState,
  SnapshotValidationValidator,
} from './api/roadmapValidations'
export {
  arbitrateFeedback,
  createReviewFeedback,
  deleteReviewFeedback,
  getReviewerRowForUser,
  listReviewerAssignmentsForWorkspace,
  listReviewerFeedbacks,
  listSnapshotFeedbacks,
  closeSnapshotReview,
  listSnapshotReviewers,
  markReviewerInvitationSent,
  openSnapshotReview,
  removeSnapshotReviewer,
  reopenSnapshotReviewer,
  submitReviewerReview,
  updateReviewFeedback,
} from './api/roadmapReviews'
export type {
  CodirDecisionStatus,
  ListReviewerAssignmentsOptions,
  ReviewKind,
  ReviewTargetType,
  ReviewerStatus,
  ReviewerWorkspaceAssignment,
  RoadmapReviewFeedback,
  RoadmapSnapshotReviewer,
} from './api/roadmapReviews'
export {
  freezeNewVersion,
  getLatestVersionForDiscourse,
  getOrCreateDiscoursForWorkspace,
  getVersionById,
  listVersionsForDiscourse,
  softDeleteDiscourseVersion,
  setDiscourseCurrentVersion,
  setWorkspaceDirigeant,
  updateVersionBlocs,
  updateVersionScore,
} from './api/discoursTransformation'
export { analyzeDiscoursWithAI } from './api/discoursAnalyze'
export type { CreateRaciChantierInput, UpdateRaciChantierInput } from './api/raci-chantiers'
export {
  createRaciChantier,
  deleteRaciChantier,
  getRaciChantiersByChantierIds,
  getRaciChantiersForProjet,
  listRaciChantiersForChantier,
  reorderRaciChantiersForChantier,
  toggleRaciChantierRole,
  updateRaciChantier,
} from './api/raci-chantiers'

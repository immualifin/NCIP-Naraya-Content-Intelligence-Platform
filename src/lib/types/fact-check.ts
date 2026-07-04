export type ClaimStatus = "passed" | "need_review" | "warning" | "failed";

export interface FactClaim {
  id: string;
  claim: string;
  source: string;
  status: ClaimStatus;
  explanation: string;
  correction?: string;
  location: string;
}

export interface FactCheckResult {
  id: string;
  articleId: string;
  articleTitle: string;
  claims: FactClaim[];
  passedCount: number;
  needReviewCount: number;
  warningCount: number;
  overallStatus: "passed" | "need_review" | "warning";
  checkedAt: string;
}

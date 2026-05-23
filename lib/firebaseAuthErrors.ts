type FirebaseAuthLikeError = {
  code?: string
  message?: string
}

const OAUTH_DOMAIN_ERROR_CODES = new Set([
  "auth/unauthorized-domain",
  "auth/operation-not-allowed",
  "auth/invalid-credential",
])

export function getGoogleSignInErrorMessage(error: FirebaseAuthLikeError): string | null {
  if (error.code === "auth/popup-closed-by-user") return null

  if (error.code === "auth/popup-blocked") {
    return "Popup was blocked by your browser. Please allow popups and try again."
  }

  if (error.code && OAUTH_DOMAIN_ERROR_CODES.has(error.code)) {
    return "Google sign-in is not enabled for this domain yet. Add this domain in Firebase Console -> Authentication -> Settings -> Authorized domains, then retry."
  }

  return error.message || "An error occurred during Google sign in."
}

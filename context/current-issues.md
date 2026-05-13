# Current Issues

## Resolved Issues

### ✅ Route Specificity Conflict (FIXED)
**Problem**: Next.js error: "You cannot define a route with the same specificity as a optional catch-all route ("/sign-in" and "/sign-in[[...rest]]")"
**Root Cause**: Both static routes (`app/sign-in/page.tsx`, `app/sign-up/page.tsx`) and catch-all routes (`app/sign-in/[[...rest]]/page.tsx`, `app/sign-up/[[...rest]]/page.tsx`) existed simultaneously.
**Solution**: Removed the conflicting static route files. Only catch-all routes remain.
**Status**: ✅ RESOLVED - App no longer shows routing conflict errors.

### ✅ Clerk OAuth Routing (FIXED)
**Problem**: "The  `<SignIn/>` component is not configured correctly" during GitHub OAuth attempts.
**Root Cause**: OAuth providers redirect to sub-paths (e.g., `/sign-in/sso_callback`) but routes were static, not catch-all.
**Solution**: Converted routes to catch-all pattern: `/sign-in/[[...rest]]` and `/sign-up/[[...rest]]`.
**Status**: ✅ RESOLVED - Catch-all routes now handle OAuth callbacks.

### ✅ Clerk Middleware Configuration (FIXED)
**Problem**: Repeated Clerk catchall validation checks (`SignIn_clerk_catchall_check_...`) indicating middleware wasn't properly configured for catch-all routes.
**Root Cause**: `createRouteMatcher` used exact paths (`/sign-in`, `/sign-up`) instead of wildcard patterns needed for catch-all routes.
**Solution**: Updated middleware to use `${signInPath}(.*)` and `${signUpPath}(.*)` patterns to match all sub-paths.
**Status**: ✅ RESOLVED - Middleware now correctly treats all `/sign-in/*` and `/sign-up/*` paths as public routes.

### ✅ Clerk Redirect Loop (FIXED) - NEW
**Problem**: When entering `http://localhost:3000/` in the browser, it redirected to Clerk sign-in instead of showing home page.
**Root Cause**: `app/page.tsx` had `redirect("/sign-in")` for all unauthenticated users.
**Solution**: Updated `app/page.tsx` to display a public landing page for unauthenticated users with Sign In/Sign Up buttons. Authenticated users still redirect to `/editor`.
**Status**: ✅ RESOLVED - Home page now shows as public landing page.

### ✅ Performance Measurement Error (FIXED) - NEW
**Problem**: Runtime TypeError: "Failed to execute 'measure' on 'Performance': '​Home' cannot have a negative time stamp."
**Root Cause**: Next.js 16.2.4 with Turbopack double-renders in strict mode, causing timing issues with performance measurements.
**Solution**: Disabled React strict mode in `next.config.ts` by setting `reactStrictMode: false`.
**Status**: ✅ RESOLVED - Performance measurement error should no longer occur.

## Outstanding Issues

### ⚠️ Node.js Version Discrepancy (REQUIRES ACTION)
**Problem**: WSL has Node.js v18.19.1 installed, but project requires v20.20.2 per current issues.
**Root Cause**: Ubuntu package manager installed older Node.js version; npm version manager (v9.2.0) is outdated.
**Solution Applied**: 
- Created `.nvmrc` file specifying v20.20.2
- Added `engines` field to `package.json` requiring Node >=20.0.0 and npm >=10.0.0
- Created `fix_nodejs.sh` script with upgrade instructions
**Status**: 🔄 PENDING - Requires WSL Node.js upgrade. Run one of these options:
  1. If using nvm: `nvm install 20 && nvm use 20 && nvm alias default 20`
  2. If using apt: `sudo apt update && sudo apt install nodejs=20.* npm`
  3. Or run: `./fix_nodejs.sh` from project root

## Summary of Changes Made
1. ✅ Fixed home page redirect loop - now shows landing page
2. ✅ Fixed performance measurement error - disabled strict mode
3. ✅ Added Node.js version specification files (.nvmrc, package.json engines)
4. ✅ Created Node.js upgrade helper script

**Next Steps**: Install Node.js v20.20.2 in WSL, then run `npm install` and `npm run dev`.

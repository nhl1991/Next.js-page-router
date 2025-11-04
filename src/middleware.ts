import { NextResponse, NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
    console.log('Edge => ', request.url)

}
 
export const config = {
  matcher: ['/((?!api|_next/static|.well-known|_next/image|.*\\.png$).*)']
}
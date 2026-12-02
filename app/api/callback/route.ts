
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const savedState = request.cookies.get("github_oauth_state")?.value;

  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  const siteUrl = process.env.SITE_URL;

  if (!clientId || !clientSecret || !siteUrl) {
    return new NextResponse("OAuth configuration is missing.", {
      status: 500,
    });
  }

  if (!code || !state || !savedState || state !== savedState) {
    return new NextResponse("Invalid OAuth request. Please try again.", {
      status: 400,
    });
  }

  try {
    const tokenResponse = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
          redirect_uri: `${siteUrl}/api/callback`,
        }),
        cache: "no-store",
      }
    );

    const data = await tokenResponse.json();

    if (!tokenResponse.ok || !data.access_token) {
      return new NextResponse("GitHub authentication failed.", {
        status: 401,
      });
    }

    const message = JSON.stringify({
      token: data.access_token,
      provider: "github",
    });

    const origin = new URL(siteUrl).origin;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>CMS Authentication</title>
        </head>
        <body>
          <p>Authentication successful. Completing login...</p>

          <script>
            const origin = ${JSON.stringify(origin)};
            const message = ${JSON.stringify(
              `authorization:github:success:${message}`
            ).replace(/</g, "\\u003c")};

            function receiveMessage(event) {
              if (
                event.origin !== origin ||
                event.source !== window.opener
              ) return;

              window.opener.postMessage(message, origin);
              window.removeEventListener("message", receiveMessage);
            }

            if (window.opener) {
              window.addEventListener("message", receiveMessage);
              window.opener.postMessage(
                "authorizing:github",
                origin
              );
            }
          </script>
        </body>
      </html>
    `;

    const response = new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });

    response.cookies.delete("github_oauth_state");

    return response;
  } catch {
    return new NextResponse("Authentication service unavailable.", {
      status: 500,
    });
  }
}

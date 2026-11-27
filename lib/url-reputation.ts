export type UrlReputation = {
  status: string;
  threat?: string;
  message: string;
};

export async function checkUrlReputation(
  rawUrl: string,
): Promise<UrlReputation> {
  const authKey = process.env.URLHAUS_AUTH_KEY;

  if (!authKey) {
    return {
      status: 'not-configured',
      message:
        'Live URL reputation is not configured. Only syntax and AI warning-signal review will be used.',
    };
  }

  try {
    const response = await fetch('https://urlhaus-api.abuse.ch/v1/url/', {
      method: 'POST',
      headers: {
        'Auth-Key': authKey,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ url: rawUrl }),
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        status: 'unavailable',
        message:
          'URLhaus reputation lookup was unavailable. Syntax and AI review only.',
      };
    }

    const data = (await response.json()) as {
      query_status?: string;
      threat?: string;
      url_status?: string;
    };

    if (data.query_status === 'ok') {
      return {
        status: 'listed',
        threat: data.threat,
        message:
          'URLhaus returned a matching entry. Review the result as a reputation signal, not a complete verdict.',
      };
    }

    return {
      status: data.query_status || 'unknown',
      message:
        'URLhaus did not return a matching record. Absence from this database does not mean a site is safe.',
    };
  } catch {
    return {
      status: 'unavailable',
      message:
        'URLhaus reputation lookup timed out. Syntax and AI review only.',
    };
  }
}

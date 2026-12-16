using System.Net.Http.Json;

namespace Tests;

public class CsrfTokenHandler : DelegatingHandler
{
    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        if (request.Method != HttpMethod.Get &&
            request.Method != HttpMethod.Head &&
            request.Method != HttpMethod.Options &&
            request.Method != HttpMethod.Trace)
        {
            using var csrfRequest = new HttpRequestMessage(
                HttpMethod.Get,
                new Uri(request.RequestUri!, "/api/security/csrf"));

            using var csrfResponse = await base.SendAsync(
                csrfRequest,
                cancellationToken);

            csrfResponse.EnsureSuccessStatusCode();

            var csrfToken = await csrfResponse.Content
                .ReadFromJsonAsync<CsrfTokenResponse>(
                    cancellationToken: cancellationToken);

            if (string.IsNullOrWhiteSpace(csrfToken?.Token))
            {
                throw new InvalidOperationException(
                    "CSRF-token ontbreekt in de response.");
            }

            request.Headers.Remove("X-CSRF-TOKEN");
            request.Headers.Add("X-CSRF-TOKEN", csrfToken.Token);
        }

        return await base.SendAsync(request, cancellationToken);
    }

    private sealed record CsrfTokenResponse(string Token);
}

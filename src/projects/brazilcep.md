---
name: "BrazilCEP"
tag: "Python"
description: "Look up Brazilian addresses by postal code through a single Python API."
url: "https://github.com/mstuttgart/brazilcep"
order: 1
---

## A small API for a common task

When someone enters a Brazilian postal code (CEP) at checkout, the form can fill in the street, district and city. I wanted that lookup to take a single function call.

```python
from brazilcep import get_address_from_cep

address = get_address_from_cep("37503-130")
print(address["city"])  # Itajubá
```

## Design philosophy

I keep the public API small and stable because applications already depend on it in production. The caller supplies a CEP and gets a dictionary back. There’s no client to initialize or HTTP session to manage.

Timeouts, proxies and provider selection are available when an application needs them. The application also decides how to handle a failed lookup. A checkout form, for example, can let the customer enter an address manually.

## Architecture

Both entry points use the same validation rules and return the same six address fields. Each lookup calls one provider. OpenCEP is the default.

<figure class="flow" aria-label="BrazilCEP lookup architecture">
  <div class="pair">
    <div><b>Sync API</b><code>get_address_from_cep()</code></div>
    <div><b>Async API</b><code>async_get_address_from_cep()</code></div>
  </div>
  <div class="node"><b>Client</b>Check the timeout, select the provider from the matching registry and normalize the CEP.</div>
  <div class="node"><b>Selected provider</b><div class="choices"><span>OpenCEP</span><span>ViaCEP</span><span>ApiCEP</span></div>Query the service and map its response.</div>
  <div class="node"><b>Address</b><code>cep · street · complement · district · city · uf</code></div>
  <figcaption>Successful lookup. Invalid input stops the request before network access.</figcaption>
</figure>

### Keeping integrations stable

Each provider has its own response format. By keeping the mapping inside BrazilCEP, I can adapt to a service change without asking every application to rewrite its form.

[Installation and examples on PyPI](https://pypi.org/project/brazilcep/)

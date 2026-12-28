---
name: "BrazilCEP"
tag: "Python"
description: "Look up Brazilian addresses by postal code through a single Python API."
url: "https://github.com/mstuttgart/brazilcep"
order: 1
---

## One interface, three providers

An order form needs an address, but each postal service has its own response format. BrazilCEP gives Python applications a common interface to ViaCEP, ApiCEP and OpenCEP.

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

---
name: "BrazilCEP"
tag: "Python"
description: "Look up Brazilian addresses by postal code through a single Python API."
url: "https://github.com/mstuttgart/brazilcep"
order: 1
---

## One interface, three providers

An order form needs an address, but each postal service has its own response format. BrazilCEP gives Python applications a common interface to ViaCEP, ApiCEP and OpenCEP.

## Lookup flow

1. The application supplies a Brazilian postal code (CEP).
2. The library queries the selected service.
3. The application receives address fields it can use to fill the form.

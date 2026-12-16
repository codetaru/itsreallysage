Save this as **`microsoft-365-business-licenses-and-admin-tools.md`** in [`src/content/posts/`](https://github.com/codetaru/itsreallysage/tree/main/src/content/posts). I checked the plan differences and admin portal details against Microsoft’s documentation. [microsoft.com](https://www.microsoft.com/en-us/microsoft-365/business/with-teams-plans-and-pricing?utm_source=chatgpt.com)

```markdown
---
title: "Office 365 at Work, Explained Simply"
author: "Derricka Allen"
pubDatetime: 2026-12-16T13:00:00-06:00
description: "A simple guide to Microsoft 365 business licenses, what IT admins do in Azure and Entra, and where I start when troubleshooting."
featured: false
draft: false
tags:
  - tech
  - microsoft-365
  - it-support
---

When someone at work says “Office 365,” they might mean Outlook, Excel, or pretty much anything that asks them to sign in with their work email. I get it. Microsoft has a lot of names for things.

For a business, Microsoft 365 can bring work email, documents, and shared files together under one work account. That matters when a new employee starts, someone gets a new computer, or a whole team suddenly can’t get into Outlook. IT has a central place to check what people have access to and what might be going wrong.

## Three common business licenses

| License | What it gives you |
|---|---|
| **Business Basic** | Business email, OneDrive, SharePoint, and web and mobile versions of apps like Word and Excel. A good fit if you mainly work in a browser. |
| **Business Standard** | Adds installable desktop apps like Word, Excel, and Outlook to the business email and collaboration tools. A good fit if you need full desktop Excel. |
| **Business Premium** | Includes the desktop apps and adds more security and device management, including Microsoft Intune and Defender for Business. A good fit when IT needs to manage company devices and apply security policies. |

Microsoft sells versions with and without Teams, so check the exact plan name before buying or assigning a license.

[Compare Microsoft 365 business plans](https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-plans-and-pricing)

## Where an IT admin goes

- **Microsoft 365 admin center** is where I’d start for user accounts, licenses, and service health. If someone says Excel works in the browser but the desktop app says it’s unlicensed, I’d check which license they have and which account they’re signed into.
- **Microsoft Entra ID**, formerly **Azure Active Directory**, is where IT manages work identities and access. If someone can’t sign in, the Entra sign-in logs can help show what happened.
- **Microsoft Intune** is where IT manages enrolled devices. An admin can deploy apps, apply settings, or check whether a laptop meets company requirements.
- **Azure** is Microsoft’s broader cloud platform. If a business runs a virtual server or uses cloud storage in Azure, IT can manage those resources in the Azure portal.

## 💡 One thing to always remember about admin.microsoft.com

**Check which organization you’re in before you change anything.** This is especially important when you support multiple businesses. Each organization’s Microsoft 365 environment is called a *tenant*. A quick check of the tenant and the user’s full email address can save you from changing the wrong account.

Once you’re in the right place, think about who’s affected. **One person?** Start with **Users → Active users** and check their account and license. **Several people having the same problem?** Check **Health → Service health** early. If Microsoft already knows about an Outlook outage, that’s useful to know before you spend time troubleshooting individual computers.

[Microsoft’s guide to the admin center](https://learn.microsoft.com/en-us/microsoft-365/admin-center/admin-center-overview)  
[Microsoft’s guide to checking service health](https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health)
```

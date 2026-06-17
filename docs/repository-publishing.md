# Repository Publishing Checklist

Use this before publishing the template to an internal UiPath GitHub organization.

## Before Push

- Run `npm test`.
- Confirm `rg "Customer Name|example.com"` only returns intentional template placeholders.
- Confirm no customer logos, screenshots, production data, secrets, generated `.nupkg` files, or `.uipath/app.config.json` files are present.
- Confirm `.env` is not committed.
- Update `package.json` if the internal repo should use a different app/package name.
- Decide whether the optional access-log backend should remain in scope for the published template.

## Suggested Repo Description

UiPath Coded Web App template for reusable customer opportunity dashboards used by sales engineers and account teams.

## Suggested First Issue Labels

- `template-content`
- `deployment`
- `documentation`
- `enhancement`
- `bug`

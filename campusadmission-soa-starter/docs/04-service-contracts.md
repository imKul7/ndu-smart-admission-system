# 04 - Service Contracts

## Auth Service
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

## Applicant Service
- `GET /api/applicant/profile`
- `PUT /api/applicant/profile`

## Registration Service
- `POST /api/registration/submit`
- `GET /api/registration/status`

## Document Service
- `POST /api/documents/upload`
- `GET /api/documents/checklist`
- `PUT /api/documents/review`

## Payment Service
- `POST /api/payments/create`
- `POST /api/payments/confirm`
- `GET /api/payments/status`

## Selection Service
- `GET /api/selection/result`
- `POST /api/selection/publish`

## Notification Service
- `POST /api/notifications/send`
- `GET /api/notifications/history`

## Reporting Service
- `GET /api/reports/summary`
- `GET /api/reports/programs`

/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractResponse } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'drive.public.serve': {
    methods: ["GET","HEAD"]
    pattern: '/uploads/*'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { '*': ParamValue[] }
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'drive.private.serve': {
    methods: ["GET","HEAD"]
    pattern: '/files/*'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { '*': ParamValue[] }
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'home': {
    methods: ["GET","HEAD"]
    pattern: '/'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'new_account.create': {
    methods: ["GET","HEAD"]
    pattern: '/signup'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['create']>>>
    }
  }
  'new_account.store': {
    methods: ["POST"]
    pattern: '/signup'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').signupValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').signupValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'new_account.sent': {
    methods: ["GET","HEAD"]
    pattern: '/signup/sent'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['sent']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/new_account_controller').default['sent']>>>
    }
  }
  'session.create': {
    methods: ["GET","HEAD"]
    pattern: '/login'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
    }
  }
  'session.store': {
    methods: ["POST"]
    pattern: '/login'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').loginValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'password_reset.create': {
    methods: ["GET","HEAD"]
    pattern: '/forgot-password'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['create']>>>
    }
  }
  'password_reset.store': {
    methods: ["POST"]
    pattern: '/forgot-password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').passwordResetRequestValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').passwordResetRequestValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'password_reset.sent': {
    methods: ["GET","HEAD"]
    pattern: '/forgot-password/sent'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['sent']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['sent']>>>
    }
  }
  'password_reset.link': {
    methods: ["GET","HEAD"]
    pattern: '/reset-password/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['link']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['link']>>>
    }
  }
  'password_reset.edit': {
    methods: ["GET","HEAD"]
    pattern: '/reset-password'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['edit']>>>
    }
  }
  'password_reset.update': {
    methods: ["POST"]
    pattern: '/reset-password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').newPasswordValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').newPasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/password_reset_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.dashboard': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/dashboard_controller').default['tenantHome']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/dashboard_controller').default['tenantHome']>>>
    }
  }
  'tenant.inventory.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/inventory'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['index']>>>
    }
  }
  'tenant.inventory.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/inventory'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inventory/validators/inventory').createInventoryItemValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inventory/validators/inventory').createInventoryItemValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.inventory.export': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/inventory/export.csv'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['exportCsv']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['exportCsv']>>>
    }
  }
  'tenant.inventory.import': {
    methods: ["POST"]
    pattern: '/t/:tenant/inventory/import'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['importCsv']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['importCsv']>>>
    }
  }
  'tenant.inventory.lots.export': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/inventory/lots.csv'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['exportLotsCsv']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['exportLotsCsv']>>>
    }
  }
  'tenant.inventory.show': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/inventory/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['show']>>>
    }
  }
  'tenant.inventory.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/inventory/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inventory/validators/inventory').updateInventoryItemValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inventory/validators/inventory').updateInventoryItemValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.inventory.movement': {
    methods: ["POST"]
    pattern: '/t/:tenant/inventory/:id/movements'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inventory/validators/inventory').inventoryMovementValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inventory/validators/inventory').inventoryMovementValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['movement']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['movement']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.inventory.tracking': {
    methods: ["PUT"]
    pattern: '/t/:tenant/inventory/:id/tracking'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inventory/validators/inventory').inventoryTrackingValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inventory/validators/inventory').inventoryTrackingValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['tracking']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['tracking']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.inventory.lots.expiry': {
    methods: ["PUT"]
    pattern: '/t/:tenant/inventory/:id/lot-expiry'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inventory/validators/inventory').lotExpiryValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inventory/validators/inventory').lotExpiryValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['lotExpiry']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['lotExpiry']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.inventory.archive': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/inventory/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['archive']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['archive']>>>
    }
  }
  'tenant.inventory.restore': {
    methods: ["POST"]
    pattern: '/t/:tenant/inventory/:id/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['restore']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inventory_controller').default['restore']>>>
    }
  }
  'tenant.transactions.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/transactions'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/transactions_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/transactions_controller').default['index']>>>
    }
  }
  'tenant.transactions.export': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/transactions/export.csv'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/transactions_controller').default['exportCsv']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/transactions_controller').default['exportCsv']>>>
    }
  }
  'tenant.transactions.sync': {
    methods: ["POST"]
    pattern: '/t/:tenant/transactions/:id/sync'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/transactions_controller').default['sync']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/transactions_controller').default['sync']>>>
    }
  }
  'tenant.today': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/today'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/today_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/today_controller').default['show']>>>
    }
  }
  'tenant.settings': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'tenant.settings.profile': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/profile'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_profile_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_profile_controller').default['show']>>>
    }
  }
  'tenant.settings.profile.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/profile'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').updateProfileValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').updateProfileValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_profile_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_profile_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.slug.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/slug'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').changeSlugValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').changeSlugValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_slug_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_slug_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.cover.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/cover'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').coverValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').coverValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_cover_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_cover_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.cover.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/cover'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_cover_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_cover_controller').default['destroy']>>>
    }
  }
  'tenant.settings.look': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/look'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/page_look_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/page_look_controller').default['show']>>>
    }
  }
  'tenant.settings.look.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/look'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').updateLookValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').updateLookValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/page_look_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/page_look_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.logo.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/logo'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').logoValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').logoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_logo_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_logo_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.logo.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/logo'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_logo_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_logo_controller').default['destroy']>>>
    }
  }
  'tenant.settings.logo.tile.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/logo/tile'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').logoTileValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').logoTileValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_logo_controller').default['tile']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_logo_controller').default['tile']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.payments': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/payments'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['index']>>>
    }
  }
  'tenant.settings.online_payments': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/online-payments'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/online_payments_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/online_payments_controller').default['show']>>>
    }
  }
  'tenant.settings.online_payments.connect': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/online-payments'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/gateway').connectGatewayValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/gateway').connectGatewayValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/online_payments_controller').default['connect']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/online_payments_controller').default['connect']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.online_payments.disconnect': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/online-payments'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/online_payments_controller').default['disconnect']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/online_payments_controller').default['disconnect']>>>
    }
  }
  'tenant.settings.billing': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/billing'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['show']>>>
    }
  }
  'tenant.settings.billing.subscribe': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/billing/subscription'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/billing/validators/billing').planChoiceValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/billing/validators/billing').planChoiceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['subscribe']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['subscribe']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.billing.cancel': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/billing/subscription/cancel'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['cancel']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['cancel']>>>
    }
  }
  'tenant.settings.billing.change_plan': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/billing/subscription/plan'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/billing/validators/billing').planChoiceValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/billing/validators/billing').planChoiceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['changePlan']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['changePlan']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.billing.sync': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/billing/sync'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['sync']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['sync']>>>
    }
  }
  'tenant.settings.billing.pay': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/billing/invoices/:id/pay'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['pay']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/billing_controller').default['pay']>>>
    }
  }
  'tenant.settings.deposits.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/deposits'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').updateDepositSettingsValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').updateDepositSettingsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/deposit_settings_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/deposit_settings_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.payments.create': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/payments/new'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['create']>>>
    }
  }
  'tenant.settings.payments.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/payments'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment_method').createPaymentMethodValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment_method').createPaymentMethodValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.payments.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/payments/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment_method').updatePaymentMethodValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment_method').updatePaymentMethodValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.payments.edit': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/payments/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['edit']>>>
    }
  }
  'tenant.settings.payments.move': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/payments/:id/move'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment_method').movePaymentMethodValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment_method').movePaymentMethodValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['move']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['move']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.payments.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/payments/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payment_methods_controller').default['destroy']>>>
    }
  }
  'tenant.settings.messages': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/messages'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/message_templates_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/message_templates_controller').default['show']>>>
    }
  }
  'tenant.settings.messages.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/messages'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/notifications/validators/message_templates').messageTemplatesValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/notifications/validators/message_templates').messageTemplatesValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/message_templates_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/message_templates_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.good_to_know': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/good-to-know'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['show']>>>
    }
  }
  'tenant.settings.good_to_know.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/good-to-know'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/good_to_know').updateGoodToKnowValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/good_to_know').updateGoodToKnowValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.hours.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/hours'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/scheduling/validators/opening_hours').openingHoursValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/scheduling/validators/opening_hours').openingHoursValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['updateHours']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['updateHours']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.closed_days.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/closed-days'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/scheduling/validators/opening_hours').closedDaysValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/scheduling/validators/opening_hours').closedDaysValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['storeClosedDays']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['storeClosedDays']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.closed_days.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/closed-days/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['destroyClosedDays']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/good_to_know_controller').default['destroyClosedDays']>>>
    }
  }
  'tenant.settings.faq_policies': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/faq-policies'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_content_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_content_controller').default['show']>>>
    }
  }
  'tenant.settings.faq_policies.faq.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/faq-policies/faq'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/studio_content/validators/studio_content').faqValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/studio_content/validators/studio_content').faqValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_content_controller').default['updateFaq']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_content_controller').default['updateFaq']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.faq_policies.policies.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/faq-policies/policies'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/studio_content/validators/studio_content').policiesValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/studio_content/validators/studio_content').policiesValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/studio_content_controller').default['updatePolicies']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/studio_content_controller').default['updatePolicies']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.members': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/members'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['index']>>>
    }
  }
  'tenant.settings.members.invitations.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/members/invitations'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/members').inviteValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/members').inviteValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['invite']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['invite']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.members.invitations.renew': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/members/invitations/:id/renew'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['renew']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['renew']>>>
    }
  }
  'tenant.settings.members.invitations.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/members/invitations/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['revoke']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['revoke']>>>
    }
  }
  'tenant.settings.members.role.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/members/:id/role'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/members').memberRoleValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/members').memberRoleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['role']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['role']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.members.inventory.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/members/:id/inventory'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/members').memberInventoryValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/members').memberInventoryValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['inventoryAccess']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['inventoryAccess']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.members.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/members/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/members_controller').default['remove']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/members_controller').default['remove']>>>
    }
  }
  'tenant.settings.discover': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/discover'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['show']>>>
    }
  }
  'tenant.settings.discover.preview': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/settings/discover/preview'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['preview']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['preview']>>>
    }
  }
  'tenant.settings.discover.place.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/settings/discover/place'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/discovery/validators/publication').discoverPlaceValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/discovery/validators/publication').discoverPlaceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['updatePlace']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['updatePlace']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.discover.listing.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/settings/discover/listing'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/discovery/validators/publication').enableListingValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/discovery/validators/publication').enableListingValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['enable']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['enable']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.settings.discover.listing.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/settings/discover/listing'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['disable']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_settings_controller').default['disable']>>>
    }
  }
  'tenant.artists': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/artists'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['index']>>>
    }
  }
  'tenant.artists.mine': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/artists/mine'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['mine']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['mine']>>>
    }
  }
  'tenant.artists.create': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/artists/new'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['create']>>>
    }
  }
  'tenant.artists.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/artist').createArtistValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/artist').createArtistValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.edit': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/artists/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['edit']>>>
    }
  }
  'tenant.artists.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/artist').updateArtistValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/artist').updateArtistValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/artists/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['destroy']>>>
    }
  }
  'tenant.artists.archive': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/:id/archive'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['archive']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['archive']>>>
    }
  }
  'tenant.artists.restore': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/:id/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['restore']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artists_controller').default['restore']>>>
    }
  }
  'tenant.artists.discover.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/:id/discover'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/discovery/validators/publication').artistDiscoverValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/discovery/validators/publication').artistDiscoverValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/artist_discover_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/artist_discover_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/:id/photos'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').addWorkPhotoValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').addWorkPhotoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/photos/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').updateWorkPhotoValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').updateWorkPhotoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/artists/photos/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').removeWorkPhotoValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').removeWorkPhotoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['destroy']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.order': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/photos/:id/order'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').orderWorkPhotosValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').orderWorkPhotosValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['order']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['order']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.ungroup': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/photos/:id/ungroup'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['ungroup']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_photos_controller').default['ungroup']>>>
    }
  }
  'tenant.artists.photos.videos.sign': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/photos/:id/videos/sign'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').signWorkVideoValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').signWorkVideoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_videos_controller').default['sign']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_videos_controller').default['sign']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.videos.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/photos/:id/videos'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').addWorkVideoValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').addWorkVideoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_videos_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_videos_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.photos.videos.stage': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/photos/:id/videos/stage'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/work_videos_controller').default['stage']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/work_videos_controller').default['stage']>>>
    }
  }
  'tenant.artists.flash.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/artists/:id/flash'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/flash/validators/flash_design').addFlashDesignValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/flash/validators/flash_design').addFlashDesignValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.flash.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/flash/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/flash/validators/flash_design').updateFlashDesignValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/flash/validators/flash_design').updateFlashDesignValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.flash.claim.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/artists/flash/:id/claim'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/flash/validators/flash_design').claimFlashDesignValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/flash/validators/flash_design').claimFlashDesignValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['claim']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['claim']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.artists.flash.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/artists/flash/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/flash_designs_controller').default['destroy']>>>
    }
  }
  'tenant.references.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/references/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/references_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/references_controller').default['destroy']>>>
    }
  }
  'tenant.inbox.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/inbox'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['index']>>>
    }
  }
  'tenant.inbox.show': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/inbox/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['show']>>>
    }
  }
  'tenant.inbox.accept': {
    methods: ["POST"]
    pattern: '/t/:tenant/inbox/:id/accept'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inquiries/validators/inquiry').acceptInquiryValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inquiries/validators/inquiry').acceptInquiryValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['accept']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['accept']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.inbox.decline': {
    methods: ["POST"]
    pattern: '/t/:tenant/inbox/:id/decline'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['decline']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['decline']>>>
    }
  }
  'tenant.inbox.contacted.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/inbox/:id/contacted'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/notifications/validators/contact').inquiryContactValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/notifications/validators/contact').inquiryContactValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['contacted']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/inquiries_controller').default['contacted']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.clients.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/clients'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['index']>>>
    }
  }
  'tenant.clients.show': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/clients/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['show']>>>
    }
  }
  'tenant.clients.edit': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/clients/:id/edit'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['edit']>>>
    }
  }
  'tenant.clients.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/clients/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/clients/validators/client').updateClientValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/clients/validators/client').updateClientValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/clients_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.create': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/projects/new'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['create']>>>
    }
  }
  'tenant.projects.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/booking').bookingValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/booking').bookingValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/bookings_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/projects'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/projects_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/projects_controller').default['index']>>>
    }
  }
  'tenant.projects.show': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/projects/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/projects_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/projects_controller').default['show']>>>
    }
  }
  'tenant.projects.quotes.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/quotes'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/quote').quoteValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/quote').quoteValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quotes_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quotes_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.quotes.accept': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/quotes/accept'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/quote').acceptQuoteValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/quote').acceptQuoteValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quotes_controller').default['accept']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quotes_controller').default['accept']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.price.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/price'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/quote').priceValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/quote').priceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/quotes_controller').default['price']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/quotes_controller').default['price']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.moves.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/moves'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/project').moveValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/project').moveValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['move']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['move']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.notes.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/projects/:id/notes'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/project').notesValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/project').notesValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['notes']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['notes']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.contacted.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/contacted'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/notifications/validators/contact').contactValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/notifications/validators/contact').contactValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['contacted']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['contacted']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.artist.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/projects/:id/artist'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/projects/validators/project').artistValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/projects/validators/project').artistValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['artist']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['artist']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.finish.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/finish'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['finish']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['finish']>>>
    }
  }
  'tenant.projects.complete.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/complete'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['complete']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_changes_controller').default['complete']>>>
    }
  }
  'tenant.projects.sessions.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/sessions'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/scheduling/validators/session').scheduleValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/scheduling/validators/session').scheduleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_sessions_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_sessions_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.deposit_link.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/deposit-link'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/deposit_links_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/deposit_links_controller').default['store']>>>
    }
  }
  'tenant.projects.payments.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/payments'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment').deskPaymentValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment').deskPaymentValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.refunds.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/refunds'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment').refundValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment').refundValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['refund']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['refund']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.deposit_outcome.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/deposit-outcome'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment').outcomeValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment').outcomeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['outcome']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['outcome']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.projects.review_link.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/projects/:id/review-link'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/review_links_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/review_links_controller').default['store']>>>
    }
  }
  'tenant.projects.review_link.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/projects/:id/review-link'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/review_links_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/review_links_controller').default['destroy']>>>
    }
  }
  'tenant.reviews.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/reviews'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['index']>>>
    }
  }
  'tenant.reviews.posts.approve': {
    methods: ["POST"]
    pattern: '/t/:tenant/reviews/posts/:id/approve'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['approve']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['approve']>>>
    }
  }
  'tenant.reviews.posts.decline': {
    methods: ["POST"]
    pattern: '/t/:tenant/reviews/posts/:id/decline'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['decline']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['decline']>>>
    }
  }
  'tenant.reviews.posts.unpublish': {
    methods: ["POST"]
    pattern: '/t/:tenant/reviews/posts/:id/unpublish'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['unpublish']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['unpublish']>>>
    }
  }
  'tenant.reviews.reply.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/reviews/:id/reply'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/studio').replyValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/studio').replyValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['reply']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['reply']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.reviews.reply.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/reviews/:id/reply'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['deleteReply']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['deleteReply']>>>
    }
  }
  'tenant.reviews.report.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/reviews/:id/report'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/studio').reportValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/studio').reportValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['report']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/reviews_controller').default['report']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.payments.verify': {
    methods: ["POST"]
    pattern: '/t/:tenant/payments/:id/verify'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment').decisionValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment').decisionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['verify']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['verify']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.payments.reject': {
    methods: ["POST"]
    pattern: '/t/:tenant/payments/:id/reject'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment').decisionValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment').decisionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['reject']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['reject']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.payments.reverse': {
    methods: ["POST"]
    pattern: '/t/:tenant/payments/:id/reverse'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/payment').decisionValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/payment').decisionValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['reverse']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['reverse']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.payments.proof.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/payments/:id/proof'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['destroyProof']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/payments_controller').default['destroyProof']>>>
    }
  }
  'tenant.sessions.outcome': {
    methods: ["POST"]
    pattern: '/t/:tenant/sessions/:id/outcome'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/scheduling/validators/session').outcomeValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/scheduling/validators/session').outcomeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_sessions_controller').default['outcome']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_sessions_controller').default['outcome']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.sessions.move': {
    methods: ["POST"]
    pattern: '/t/:tenant/sessions/:id/move'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/scheduling/validators/session').sessionTimeValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/scheduling/validators/session').sessionTimeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/project_sessions_controller').default['move']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/project_sessions_controller').default['move']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.calendar.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/calendar'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/calendar_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/calendar_controller').default['index']>>>
    }
  }
  'tenant.portfolio': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/portfolio'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/portfolio_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/portfolio_controller').default['index']>>>
    }
  }
  'tenant.portfolio.bulk': {
    methods: ["POST"]
    pattern: '/t/:tenant/portfolio/bulk'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/artists/validators/work_photo').bulkWorkPhotosValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/artists/validators/work_photo').bulkWorkPhotosValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/portfolio_controller').default['bulk']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/portfolio_controller').default['bulk']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/design-lab'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['index']>>>
    }
  }
  'tenant.design_lab.history': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/design-lab/history'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['history']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['history']>>>
    }
  }
  'tenant.design_lab.store': {
    methods: ["POST"]
    pattern: '/t/:tenant/design-lab'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/design_lab/validators/design_lab').createDesignProjectValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/design_lab/validators/design_lab').createDesignProjectValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.show': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/design-lab/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['show']>>>
    }
  }
  'tenant.design_lab.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/design-lab/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/design_lab/validators/design_lab').updateDesignProjectValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/design_lab/validators/design_lab').updateDesignProjectValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.destroy': {
    methods: ["DELETE"]
    pattern: '/t/:tenant/design-lab/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['destroy']>>>
    }
  }
  'tenant.design_lab.generate': {
    methods: ["POST"]
    pattern: '/t/:tenant/design-lab/:id/generations'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/design_lab/validators/design_lab').generationValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/design_lab/validators/design_lab').generationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['generate']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['generate']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.status': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/design-lab/:id/status'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['status']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['status']>>>
    }
  }
  'tenant.design_lab.retry': {
    methods: ["POST"]
    pattern: '/t/:tenant/design-lab/generations/:id/retry'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/design_lab/validators/design_lab').retryGenerationValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/design_lab/validators/design_lab').retryGenerationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['retry']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['retry']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.assets.update': {
    methods: ["PUT"]
    pattern: '/t/:tenant/design-lab/assets/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/design_lab/validators/design_lab').updateDesignAssetValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/design_lab/validators/design_lab').updateDesignAssetValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['updateAsset']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['updateAsset']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.assets.select': {
    methods: ["POST"]
    pattern: '/t/:tenant/design-lab/assets/:id/select'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/design_lab/validators/design_lab').selectDesignAssetValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/design_lab/validators/design_lab').selectDesignAssetValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['selectAsset']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['selectAsset']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'tenant.design_lab.assets.download': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/design-lab/assets/:id/download'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['download']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/design_lab_controller').default['download']>>>
    }
  }
  'tenant.alerts.index': {
    methods: ["GET","HEAD"]
    pattern: '/t/:tenant/alerts'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alerts_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alerts_controller').default['index']>>>
    }
  }
  'tenant.alerts.read': {
    methods: ["POST"]
    pattern: '/t/:tenant/alerts/read'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alerts_controller').default['readAll']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alerts_controller').default['readAll']>>>
    }
  }
  'tenant.alerts.open': {
    methods: ["POST"]
    pattern: '/t/:tenant/alerts/:id/open'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alerts_controller').default['open']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alerts_controller').default['open']>>>
    }
  }
  'email_verification.link': {
    methods: ["GET","HEAD"]
    pattern: '/verify-email/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['link']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['link']>>>
    }
  }
  'email_verification.show': {
    methods: ["GET","HEAD"]
    pattern: '/verify-email'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['show']>>>
    }
  }
  'email_verification.confirm': {
    methods: ["POST"]
    pattern: '/verify-email'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['confirm']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['confirm']>>>
    }
  }
  'invitations.link': {
    methods: ["GET","HEAD"]
    pattern: '/invitations/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/invitations_controller').default['link']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/invitations_controller').default['link']>>>
    }
  }
  'invitations.show': {
    methods: ["GET","HEAD"]
    pattern: '/invitations'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/invitations_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/invitations_controller').default['show']>>>
    }
  }
  'dashboard': {
    methods: ["GET","HEAD"]
    pattern: '/dashboard'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/dashboard_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/dashboard_controller').default['show']>>>
    }
  }
  'session.destroy': {
    methods: ["POST"]
    pattern: '/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
    }
  }
  'email_verification.notice': {
    methods: ["GET","HEAD"]
    pattern: '/confirm-email'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['notice']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['notice']>>>
    }
  }
  'email_verification.resend': {
    methods: ["POST"]
    pattern: '/confirm-email'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['resend']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/email_verification_controller').default['resend']>>>
    }
  }
  'onboarding.create': {
    methods: ["GET","HEAD"]
    pattern: '/onboarding'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/onboarding_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/onboarding_controller').default['create']>>>
    }
  }
  'onboarding.store': {
    methods: ["POST"]
    pattern: '/onboarding'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/tenancy/validators/tenant').createTenantValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#modules/tenancy/validators/tenant').createTenantValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/onboarding_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/onboarding_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'invitations.accept': {
    methods: ["POST"]
    pattern: '/invitations'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/invitations_controller').default['accept']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/invitations_controller').default['accept']>>>
    }
  }
  'account.show': {
    methods: ["GET","HEAD"]
    pattern: '/account'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['show']>>>
    }
  }
  'account.password.update': {
    methods: ["PUT"]
    pattern: '/account/password'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').changePasswordValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').changePasswordValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['changePassword']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['changePassword']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'account.sign_out_others': {
    methods: ["POST"]
    pattern: '/account/sign-out-others'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/account_controller').default['signOutOthers']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/account_controller').default['signOutOthers']>>>
    }
  }
  'admin.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'admin.studios': {
    methods: ["GET","HEAD"]
    pattern: '/admin/studios'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['index']>>>
    }
  }
  'admin.studios.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/studios/:slug'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['show']>>>
    }
  }
  'admin.studios.discover.suspend': {
    methods: ["POST"]
    pattern: '/admin/studios/:slug/discover/suspend'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').discoverReasonValidator)>>
      paramsTuple: [ParamValue]
      params: { slug: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').discoverReasonValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['suspendDiscover']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['suspendDiscover']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.studios.discover.restore': {
    methods: ["POST"]
    pattern: '/admin/studios/:slug/discover/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['restoreDiscover']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['restoreDiscover']>>>
    }
  }
  'admin.studios.photos.suspend': {
    methods: ["POST"]
    pattern: '/admin/studios/:slug/photos/:photo/suspend'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').discoverReasonValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { slug: ParamValue; photo: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').discoverReasonValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['suspendPhoto']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['suspendPhoto']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.studios.photos.restore': {
    methods: ["POST"]
    pattern: '/admin/studios/:slug/photos/:photo/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { slug: ParamValue; photo: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['restorePhoto']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['restorePhoto']>>>
    }
  }
  'admin.studios.pilot.grant': {
    methods: ["POST"]
    pattern: '/admin/studios/:slug/pilot'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').pilotGrantValidator)>>
      paramsTuple: [ParamValue]
      params: { slug: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').pilotGrantValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['grantPilot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['grantPilot']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.studios.pilot.end': {
    methods: ["POST"]
    pattern: '/admin/studios/:slug/pilot/end'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { slug: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['endPilot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_studios_controller').default['endPilot']>>>
    }
  }
  'admin.reports': {
    methods: ["GET","HEAD"]
    pattern: '/admin/reports'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['reports']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['reports']>>>
    }
  }
  'admin.reviews.takedown': {
    methods: ["POST"]
    pattern: '/admin/reviews/:id/takedown'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['takedownReview']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['takedownReview']>>>
    }
  }
  'admin.reviews.restore': {
    methods: ["POST"]
    pattern: '/admin/reviews/:id/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['restoreReview']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['restoreReview']>>>
    }
  }
  'admin.reviews.dismiss': {
    methods: ["POST"]
    pattern: '/admin/reviews/:id/dismiss'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['dismiss']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['dismiss']>>>
    }
  }
  'admin.reviews.reply.takedown': {
    methods: ["POST"]
    pattern: '/admin/reviews/:id/reply/takedown'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['takedownReply']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['takedownReply']>>>
    }
  }
  'admin.reviews.reply.restore': {
    methods: ["POST"]
    pattern: '/admin/reviews/:id/reply/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['restoreReply']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['restoreReply']>>>
    }
  }
  'admin.posts.takedown': {
    methods: ["POST"]
    pattern: '/admin/posts/:id/takedown'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['takedownPost']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['takedownPost']>>>
    }
  }
  'admin.posts.restore': {
    methods: ["POST"]
    pattern: '/admin/posts/:id/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['restorePost']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_reviews_controller').default['restorePost']>>>
    }
  }
  'admin.metrics': {
    methods: ["GET","HEAD"]
    pattern: '/admin/metrics'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_metrics_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_metrics_controller').default['index']>>>
    }
  }
  'admin.accounts': {
    methods: ["GET","HEAD"]
    pattern: '/admin/accounts'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_accounts_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_accounts_controller').default['index']>>>
    }
  }
  'admin.accounts.verify': {
    methods: ["POST"]
    pattern: '/admin/accounts/verify'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin').verifyAccountValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin').verifyAccountValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_accounts_controller').default['verify']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_accounts_controller').default['verify']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.billing': {
    methods: ["GET","HEAD"]
    pattern: '/admin/billing'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['billingIndex']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['billingIndex']>>>
    }
  }
  'admin.billing.end_access': {
    methods: ["POST"]
    pattern: '/admin/billing/end-access'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['endAccess']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['endAccess']>>>
    }
  }
  'admin.payments': {
    methods: ["GET","HEAD"]
    pattern: '/admin/payments'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['gatewaysIndex']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['gatewaysIndex']>>>
    }
  }
  'admin.payments.review': {
    methods: ["POST"]
    pattern: '/admin/payments/review'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['review']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin_controller').default['review']>>>
    }
  }
  'api.v1.webhooks.platform': {
    methods: ["POST"]
    pattern: '/api/v1/webhooks/paybridgenp/platform'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/paybridge_webhooks_controller').default['platform']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/paybridge_webhooks_controller').default['platform']>>>
    }
  }
  'api.v1.webhooks.studio': {
    methods: ["POST"]
    pattern: '/api/v1/webhooks/paybridgenp/studios/:key'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { key: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/paybridge_webhooks_controller').default['studio']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/paybridge_webhooks_controller').default['studio']>>>
    }
  }
  'api.v1.styles.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/styles'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_styles_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_styles_controller').default['index']>>>
    }
  }
  'api.v1.discover.studios.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/discovery/validators/discover').listDiscoverStudiosValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studios']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studios']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.discover.studios.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { studio: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studio']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studio']>>>
    }
  }
  'api.v1.discover.studios.artists.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio/artists'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { studio: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtists']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtists']>>>
    }
  }
  'api.v1.discover.studios.artists.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio/artists/:artist'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { studio: ParamValue; artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtist']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtist']>>>
    }
  }
  'api.v1.discover.studios.reviews.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio/reviews'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { studio: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioReviews']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioReviews']>>>
    }
  }
  'api.v1.discover.studios.fresh_ink.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio/fresh-ink'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { studio: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioFreshInk']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioFreshInk']>>>
    }
  }
  'api.v1.discover.studios.artists.reviews.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio/artists/:artist/reviews'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { studio: ParamValue; artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtistReviews']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtistReviews']>>>
    }
  }
  'api.v1.discover.studios.artists.fresh_ink.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/studios/:studio/artists/:artist/fresh-ink'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { studio: ParamValue; artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtistFreshInk']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['studioArtistFreshInk']>>>
    }
  }
  'api.v1.discover.artists.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/artists'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/discovery/validators/discover').listDiscoverArtistsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['artists']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['artists']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.discover.artists.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/artists/:artist'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['independentArtist']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['independentArtist']>>>
    }
  }
  'api.v1.discover.artists.reviews.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/artists/:artist/reviews'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['independentArtistReviews']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['independentArtistReviews']>>>
    }
  }
  'api.v1.discover.artists.fresh_ink.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/artists/:artist/fresh-ink'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['independentArtistFreshInk']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['independentArtistFreshInk']>>>
    }
  }
  'api.v1.discover.fresh_ink.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/fresh-ink'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/discovery/validators/discover').listDiscoverFreshInkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['freshInk']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['freshInk']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.discover.tattoos.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/tattoos'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/discovery/validators/discover').listDiscoverTattoosValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['tattoos']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['tattoos']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.discover.tattoos.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/tattoos/:tattoo'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tattoo: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['tattoo']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['tattoo']>>>
    }
  }
  'api.v1.discover.styles.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/styles'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['styles']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['styles']>>>
    }
  }
  'api.v1.discover.locations.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/locations'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['locations']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['locations']>>>
    }
  }
  'api.v1.discover.sitemap.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/discover/sitemap/:kind'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { kind: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/discovery/validators/discover').listDiscoverSitemapValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['sitemap']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/discover_controller').default['sitemap']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.studio': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_studio_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_studio_controller').default['show']>>>
    }
  }
  'api.v1.artists.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/artists'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_artists_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_artists_controller').default['index']>>>
    }
  }
  'api.v1.artists.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/artists/:artist'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; artist: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_artists_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_artists_controller').default['show']>>>
    }
  }
  'api.v1.work.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/work'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/storefront/validators/work').listWorkValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_work_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_work_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.work.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/work/:photo'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; photo: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_work_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_work_controller').default['show']>>>
    }
  }
  'api.v1.flash.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/flash'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQueryForGet<InferInput<(typeof import('#modules/storefront/validators/flash').listFlashValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_flash_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_flash_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.flash.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/flash/:design'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; design: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_flash_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_flash_controller').default['show']>>>
    }
  }
  'api.v1.reviews.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/reviews'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_studio_reviews_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_studio_reviews_controller').default['index']>>>
    }
  }
  'api.v1.fresh_ink.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/fresh-ink'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_studio_reviews_controller').default['freshInk']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_studio_reviews_controller').default['freshInk']>>>
    }
  }
  'api.v1.inquiries.store': {
    methods: ["POST"]
    pattern: '/api/v1/tenants/:tenant/inquiries'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/inquiries/validators/intake').intakeValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/inquiries/validators/intake').intakeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_inquiries_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_inquiries_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.inquiry_status.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/inquiry-status'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_inquiry_status_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_inquiry_status_controller').default['show']>>>
    }
  }
  'api.v1.deposits.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/deposits/:token'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_deposits_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_deposits_controller').default['show']>>>
    }
  }
  'api.v1.deposits.store': {
    methods: ["POST"]
    pattern: '/api/v1/tenants/:tenant/deposits/:token'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/payments/validators/deposit_proof').depositProofValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; token: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/payments/validators/deposit_proof').depositProofValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_deposits_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_deposits_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.deposits.checkout': {
    methods: ["POST"]
    pattern: '/api/v1/tenants/:tenant/deposits/:token/checkout'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; token: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_deposits_controller').default['checkout']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_deposits_controller').default['checkout']>>>
    }
  }
  'api.v1.review.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/tenants/:tenant/review'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['show']>>>
    }
  }
  'api.v1.review.update': {
    methods: ["PUT"]
    pattern: '/api/v1/tenants/:tenant/review'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/review_page').submitReviewPageValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/review_page').submitReviewPageValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.review.review.destroy': {
    methods: ["DELETE"]
    pattern: '/api/v1/tenants/:tenant/review/review'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['destroyReview']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['destroyReview']>>>
    }
  }
  'api.v1.review.post.destroy': {
    methods: ["DELETE"]
    pattern: '/api/v1/tenants/:tenant/review/post'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['destroyPost']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['destroyPost']>>>
    }
  }
  'api.v1.review.post.order': {
    methods: ["PUT"]
    pattern: '/api/v1/tenants/:tenant/review/post/order'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/review_page').reorderPostValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/review_page').reorderPostValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['reorder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['reorder']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.review.photos.store': {
    methods: ["POST"]
    pattern: '/api/v1/tenants/:tenant/review/photos'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/review_page').addPostPhotoValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/review_page').addPostPhotoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['storePhoto']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['storePhoto']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.review.videos.sign': {
    methods: ["POST"]
    pattern: '/api/v1/tenants/:tenant/review/videos/sign'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/review_page').signPostVideoValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/review_page').signPostVideoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['signVideo']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['signVideo']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.review.videos.stage': {
    methods: ["PUT"]
    pattern: '/api/v1/tenants/:tenant/review/videos/stage'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['stageVideo']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['stageVideo']>>>
    }
  }
  'api.v1.review.videos.store': {
    methods: ["POST"]
    pattern: '/api/v1/tenants/:tenant/review/videos'
    types: {
      body: ExtractBody<InferInput<(typeof import('#modules/reviews/validators/review_page').addPostVideoValidator)>>
      paramsTuple: [ParamValue]
      params: { tenant: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#modules/reviews/validators/review_page').addPostVideoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['storeVideo']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['storeVideo']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'api.v1.review.media.destroy': {
    methods: ["DELETE"]
    pattern: '/api/v1/tenants/:tenant/review/media/:media'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { tenant: ParamValue; media: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['destroyMedia']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/public_reviews_controller').default['destroyMedia']>>>
    }
  }
}

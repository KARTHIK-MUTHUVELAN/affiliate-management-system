# Database Schema / ER Diagram

```mermaid
erDiagram
    USER ||--|| AFFILIATE : has
    AFFILIATE ||--o{ AFFILIATE_LINK : creates
    AFFILIATE ||--o{ CLICK : generates
    AFFILIATE_LINK ||--o{ CLICK : receives
    CLICK ||--o| CONVERSION : leads_to
    AFFILIATE ||--o{ CONVERSION : earns
    PRODUCT ||--o{ CONVERSION : belongs_to
    PRODUCT ||--o{ COMMISSION_RULE : has
    AFFILIATE ||--o{ PAYOUT : receives
    AFFILIATE ||--o{ FRAUD_ALERT : triggers
    CREATIVE {
      string title
      string type
      string imageUrl
      string fileUrl
      string couponCode
    }
    USER {
      string name
      string email
      string password
      string role
      string status
      string phone
    }
    AFFILIATE {
      string affiliateCode
      string address
      string kycDocument
      string paymentMethod
      number totalClicks
      number totalConversions
      number totalEarnings
      number availableBalance
      number paidAmount
      number fraudScore
    }
    AFFILIATE_LINK {
      string baseUrl
      string referralUrl
      string subId
      string deepLink
      date expiryDate
      boolean isActive
    }
    CLICK {
      string ipAddress
      string userAgent
      string referrer
      string cookieId
      boolean isFraud
    }
    CONVERSION {
      string orderId
      number saleAmount
      string commissionType
      number commissionValue
      number commissionAmount
      string status
      boolean isFraud
    }
    COMMISSION_RULE {
      string name
      string type
      number flatAmount
      number percentage
      number minVolume
      number maxVolume
      number bonusAmount
    }
    PAYOUT {
      number totalAmount
      number tdsAmount
      number finalAmount
      string paymentMethod
      string payoutStatus
      string transactionRef
    }
    PRODUCT {
      string name
      string category
      number price
      string defaultCommissionType
      number defaultCommissionValue
      boolean isActive
    }
    FRAUD_ALERT {
      string reason
      string severity
    }
```

## Relationships

- One user has one affiliate profile
- One affiliate can create many referral links
- One referral link can generate many clicks
- One click may produce one conversion
- One affiliate can have many conversions and payouts
- One product can have many commission rules
- Fraud alerts track suspicious clicks or conversions

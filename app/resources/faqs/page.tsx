"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const faqCategories = [
  {
    id: "general",
    name: "General & Getting Started",
    faqs: [
      {
        question: "What services do you offer?",
        answer: "We offer tailored payment solutions, foreign exchange/remittance services, cards & wallets and payment accounts for individuals and businesses."
      },
      {
        question: "Who can use your services?",
        answer: "Our services are available to both individuals and businesses who need to send or receive money internationally."
      },
      {
        question: "Which countries can I send money to?",
        answer: "We support transfers to over 200 of countries. Please check our supported countries list for specific destinations."
      },
      {
        question: "What currencies do you support?",
        answer: "We support with 120+ currencies including USD, EUR, GBP, AUD, CAD, AED, SAR, PKR, INR"
      },
      {
        question: "Do I need to open an account to use your services?",
        answer: "Yes, all users must create and verify an account before sending or receiving money. For support required outside of this - please contact us"
      },
      {
        question: "How do I sign up?",
        answer: "Click the 'Sign Up' button on our website and follow the registration steps. It only takes a few minutes."
      },
      {
        question: "What if I forgot my password?",
        answer: "You can reset your password using the 'Forgot Password' link on the login page."
      },
      {
        question: "Is there a mobile app?",
        answer: "Yes, our mobile app is available for iOS and Android, allowing you to send money and track transfers on the go."
      }
    ]
  },
  {
    id: "transfers",
    name: "Transfers & Payments",
    faqs: [
      {
        question: "How do I send money abroad?",
        answer: "You can send money by logging into your account, selecting the destination, entering the recipient's details, and confirming the payment."
      },
      {
        question: "How long does it take for the recipient to receive the money?",
        answer: "Transfer times vary by country and currency, with most transactions being able to credit instantly - all other transactions are completed within 1–3 business days."
      },
      {
        question: "Can I track my transfer?",
        answer: "Yes, once your transfer is initiated, you'll receive a unique tracking number. Log into your account or use our mobile app to track the status in real-time. We'll also send email/SMS notifications at key stages."
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept bank transfers, debit cards, credit cards, and digital wallets depending on your location. Available payment methods are shown during the transfer creation process."
      },
      {
        question: "What is the maximum amount I can send?",
        answer: "Limits vary depending on your account type (personal or business), the destination country, and regulatory requirements."
      },
      {
        question: "Can I send money to a family member overseas?",
        answer: "Absolutely. Our platform is ideal for personal remittances, including family support, tuition payments, gifts etc."
      },
      {
        question: "What if I entered the wrong recipient information?",
        answer: "Please contact our support team immediately. If the transfer hasn't been processed, we may be able to cancel or correct it."
      },
      {
        question: "Do you support recurring transfers?",
        answer: "Yes, you can schedule regular transfers for rent, mortgage, or tuition payments."
      },
      {
        question: "Can I pay using a credit or debit card?",
        answer: "We accept several payment methods including bank transfers, debit cards, and in some cases, credit cards."
      },
      {
        question: "Can I cancel a transfer?",
        answer: "Transfers can be canceled if they haven't been completed. Once a transfer is processed, cancellations may not be possible."
      },
      {
        question: "What time of day should I make a transfer for same-day delivery?",
        answer: "Cut-off times vary by currency and destination. Generally, transfers initiated before 2 PM (local time) are eligible for same-day processing."
      },
      {
        question: "Why is my transfer delayed?",
        answer: "Delays can be caused by bank holidays, incorrect recipient details, or compliance reviews. We'll notify you if additional action is required."
      },
      {
        question: "Can I send money to a bank in a rural or remote location?",
        answer: "In many cases, yes. We work with a global network of banking partners, but remote areas may experience longer delivery times."
      },
      {
        question: "What does 'settlement date' mean?",
        answer: "The settlement date is the day the funds are expected to arrive in the recipient's account."
      },
      {
        question: "Do you support local payout methods like mobile money or cash pickup?",
        answer: "In select countries, yes. We offer alternative delivery methods including mobile wallets and cash collection through local partners."
      },
      {
        question: "Can I send money to a country with currency restrictions?",
        answer: "Some countries have currency controls. We'll advise you of any limitations during the booking process."
      },
      {
        question: "Can I schedule a future-dated payment?",
        answer: "Yes, you can set up a transfer to be sent on a future date, ideal for rent, tuition, or supplier invoices."
      },
      {
        question: "Can I split a large payment into multiple smaller ones?",
        answer: "Yes, you can schedule or manually send partial payments if that better suits your financial planning or local banking rules. Please note that additional charges apply in this instance."
      }
    ]
  },
  {
    id: "business",
    name: "Business Services",
    faqs: [
      {
        question: "What types of business transfers do you support?",
        answer: "We support supplier payments, payroll, overseas investments, and multi-currency accounts for cross-border operations."
      },
      {
        question: "Can you help us manage foreign exchange risk?",
        answer: "Yes, we offer tailored hedging solutions such as forward contracts and market orders to help you manage FX risk."
      },
      {
        question: "Do you integrate with accounting or ERP systems?",
        answer: "We offer API integrations and support for various financial platforms to streamline your payment workflows."
      },
      {
        question: "Is there a minimum or maximum transfer amount?",
        answer: "Minimum and maximum limits may vary by currency and destination. Please contact us for your specific needs."
      },
      {
        question: "Do you offer dedicated account managers?",
        answer: "Yes, business clients can access a dedicated account manager for support and guidance."
      },
      {
        question: "What industries do you serve?",
        answer: "We work with import/export businesses, tech companies, educational institutions, travel agencies, and more."
      },
      {
        question: "How can your FX service benefit my business?",
        answer: "We offer competitive exchange rates, lower fees than traditional banks, and tools to manage currency risk—helping you save time and money."
      },
      {
        question: "Do you offer bulk payments or mass payouts?",
        answer: "Yes, we support batch payment processing for payroll, contractor payments, and supplier settlements."
      },
      {
        question: "Can I add multiple users to my business account?",
        answer: "Yes, you can add team members with custom permissions for viewing, initiating, or approving transactions."
      },
      {
        question: "Is dual approval available for payments?",
        answer: "Yes, our platform supports dual authorization workflows for enhanced internal control."
      },
      {
        question: "Can I assign different access levels for staff?",
        answer: "Absolutely. Admins can assign roles like viewer, approver, or full access, ensuring secure delegation of tasks."
      },
      {
        question: "Do you offer FX market insights or forecasts?",
        answer: "Yes, we provide regular market updates, trend analysis, and exchange rate alerts to help you make informed decisions."
      },
      {
        question: "Can I simulate a transfer before committing?",
        answer: "Yes, our platform offers a 'quote only' feature to preview exchange rates and fees without initiating a transfer."
      },
      {
        question: "Do you provide training or onboarding for new business clients?",
        answer: "Yes, we offer onboarding sessions and tutorials for business teams to ensure you get the most out of our platform."
      },
      {
        question: "Do you support payouts to freelancers or gig workers abroad?",
        answer: "Yes, we help platforms and businesses pay freelancers globally with fast, affordable FX transfers."
      },
      {
        question: "Can real estate buyers use your service for cross-border purchases?",
        answer: "Absolutely. We support large one-time transfers for property purchases and can help with rate timing strategies."
      }
    ]
  },
  {
    id: "fees",
    name: "Fees & Exchange Rates",
    faqs: [
      {
        question: "What are your fees and exchange rates?",
        answer: "Our fees vary depending on the destination and amount. We offer competitive exchange rates with full transparency. A quote will be provided before you confirm your transaction."
      },
      {
        question: "Are there hidden charges?",
        answer: "No, we believe in full transparency. All fees are disclosed before you confirm a transfer."
      },
      {
        question: "Why is the exchange rate different from the one I see online?",
        answer: "Market exchange rates fluctuate constantly. We offer real-time rates based on interbank pricing, with a small margin applied."
      },
      {
        question: "How do I get a quote?",
        answer: "You can get a live quote by logging into your account or contacting our support team."
      },
      {
        question: "Do you charge monthly or subscription fees?",
        answer: "No, there are no monthly fees. We only charge a fee per transaction, which is shown upfront."
      },
      {
        question: "Do you offer volume discounts for frequent users?",
        answer: "Yes, high-volume customers and businesses may qualify for discounted fees or preferential FX rates. Contact us for eligibility."
      },
      {
        question: "What's the difference between mid-market and customer rates?",
        answer: "The mid-market rate is the 'real' exchange rate you see on financial sites. Our customer rate includes a small markup for service and risk coverage."
      },
      {
        question: "Why do FX rates change throughout the day?",
        answer: "Exchange rates are affected by market demand, economic data, interest rates, geopolitical events, and global trading activity."
      },
      {
        question: "Can I set exchange rate alerts?",
        answer: "Yes, you can set alerts for specific currency pairs and target rates."
      },
      {
        question: "What happens if the FX market moves suddenly after I book a transfer?",
        answer: "Your rate is locked at the time of confirmation. If you need flexibility, we offer tools like rate alerts and limit orders."
      },
      {
        question: "Do you notify customers during high market volatility?",
        answer: "Yes, we provide updates and warnings when markets are volatile so you can make informed transfer decisions."
      },
      {
        question: "Can I lock in an exchange rate for a future transfer?",
        answer: "Yes, we offer forward contracts that allow you to fix a rate today for a transfer in the future, helping protect against currency fluctuations."
      },
      {
        question: "Can I freeze an FX rate before I fund the transfer?",
        answer: "Yes, our platform allows you to lock a rate for a limited window (usually 30 minutes) before completing payment."
      },
      {
        question: "Can I delay a transfer until the FX rate improves?",
        answer: "Yes, you can use our 'rate trigger' feature to delay a transfer until a target exchange rate is reached."
      }
    ]
  },
  {
    id: "security",
    name: "Security & Compliance",
    faqs: [
      {
        question: "Is my money safe?",
        answer: "Yes, we are regulated by [Regulatory Authority] and comply with all applicable laws to ensure the safety of your funds."
      },
      {
        question: "How do you protect my data and transactions?",
        answer: "We use bank-level encryption and multi-factor authentication to ensure your information and funds are secure. We are FCA Regulated as well as PSD2 & GDPR Compliant"
      },
      {
        question: "Are you regulated?",
        answer: "Yes, we are fully licensed and regulated by the FCA in compliance with local and international financial laws."
      },
      {
        question: "What should I do if I suspect fraud or unauthorized activity?",
        answer: "Contact our support team immediately. We take fraud prevention seriously and will assist you right away."
      },
      {
        question: "What documents do I need to verify my account?",
        answer: "For an Individual Account - typically, we require a government-issued photo ID and proof of address. Additional documentation may be requested as needed. For Businesses - typically we require government-issued IDs and Proof of Residential Addresses for all directors/authorised persons as well as a copy of the Businesses Bank Statements"
      },
      {
        question: "How do you verify users?",
        answer: "We use a combination of identity verification checks, including government-issued IDs and proof of address."
      },
      {
        question: "Why do you ask for additional documentation?",
        answer: "For compliance with anti-money laundering (AML) and counter-terrorist financing (CTF) regulations."
      },
      {
        question: "Is my information shared with third parties?",
        answer: "We do not share your information except as required by law or to fulfill your transaction (e.g., with payment partners)."
      },
      {
        question: "Are there any sanctions or embargo restrictions?",
        answer: "Yes, we comply with international sanctions and cannot process transactions involving restricted countries or individuals."
      },
      {
        question: "What is the difference between AML and KYC checks?",
        answer: "AML (Anti-Money Laundering) involves monitoring transactions for suspicious activity. KYC (Know Your Customer) is about verifying your identity before doing business."
      },
      {
        question: "What happens if my transaction is flagged for review?",
        answer: "If your transfer is flagged, it may be temporarily delayed while we conduct additional verification. We'll contact you if more information is needed."
      },
      {
        question: "How can I tell if a payment request is a scam?",
        answer: "Be cautious if someone is rushing you, asking for secrecy, or offering unrealistic rewards. Contact us immediately if you suspect fraud."
      },
      {
        question: "Can you block known scam recipients or blacklist accounts?",
        answer: "Yes, we actively block suspicious accounts and monitor transactions using fraud detection technology."
      },
      {
        question: "Can I send money anonymously?",
        answer: "No. We comply with AML (Anti-Money Laundering) laws and require full sender verification for every transaction."
      },
      {
        question: "Is card fraud common in international transfers?",
        answer: "We use AI-driven fraud detection, 3D Secure, and transaction monitoring to protect every card-based FX transaction."
      },
      {
        question: "What is 3D Secure (3DS), and why am I being asked for it?",
        answer: "3DS is an extra layer of authentication mandated by many banks for online card transactions. It protects against unauthorized use."
      }
    ]
  },
  {
    id: "cards-wallets",
    name: "Cards & Digital Wallets",
    faqs: [
      {
        question: "Can I fund my transfer using a debit or credit card?",
        answer: "Yes, we accept most major debit and credit cards (Visa, Mastercard). Card payments may be subject to additional verification and fees."
      },
      {
        question: "Are there extra fees for using a credit card?",
        answer: "Yes, credit card transactions may incur a higher processing fee due to third-party costs. The total fee is shown before you confirm the transfer."
      },
      {
        question: "Why was my card declined?",
        answer: "Card declines may occur due to incorrect details, insufficient funds, card issuer restrictions, or international transaction blocks. Please try another card or contact your bank."
      },
      {
        question: "Can I save my card for future transfers?",
        answer: "Yes, you can securely save multiple payment cards to your account for faster repeat transactions."
      },
      {
        question: "Can I send money to a mobile wallet like M-Pesa or GCash?",
        answer: "Yes, we support mobile wallet payouts in select countries. Simply enter the recipient's mobile number and select the appropriate wallet."
      },
      {
        question: "What virtual wallets do you support?",
        answer: "We support popular services like Paytm (India), M-Pesa (Kenya), GCash (Philippines), bKash (Bangladesh), and more depending on your location."
      },
      {
        question: "Can I fund a transfer using Apple Pay, Google Pay, or PayPal?",
        answer: "We support Apple Pay and Google Pay in certain regions. PayPal support may be limited or unavailable depending on compliance requirements."
      },
      {
        question: "How do I link my digital wallet to your platform?",
        answer: "You can link a supported wallet during the payment process or from your account settings under 'Payment Methods.'"
      },
      {
        question: "Can I withdraw funds from my FX balance to a digital wallet?",
        answer: "In some regions, yes. You can move funds from your multi-currency account or FX balance to a local wallet like Wise or a mobile money account."
      },
      {
        question: "Do you support virtual cards for international spending?",
        answer: "Not currently, but we're exploring partnerships to issue virtual FX cards for international shopping or travel."
      },
      {
        question: "Is it safe to store my card or wallet information?",
        answer: "Yes. We use PCI-DSS compliant systems and tokenization to protect your card and wallet data."
      },
      {
        question: "How do I remove a saved card or wallet from my account?",
        answer: "Go to your payment settings, select the method you want to remove, and click 'Delete.' Changes take effect immediately."
      },
      {
        question: "Are there spending limits when paying by card or wallet?",
        answer: "Yes. Limits depend on the card type, your verification status, and your location. Wallet transfers may have different caps than bank transfers."
      },
      {
        question: "Do I need to verify my card before use?",
        answer: "Some cards may require a small test charge to verify ownership. You'll need to confirm the exact amount or enter a code sent by your bank."
      },
      {
        question: "Can I use a card issued in one country to send money from another?",
        answer: "Yes, in many cases. However, this may trigger additional verification or cross-border fees depending on your card issuer."
      },
      {
        question: "Are transfers to wallets instant?",
        answer: "Most wallet transfers are processed within minutes. In rare cases, delays may occur due to network congestion or wallet provider issues."
      },
      {
        question: "Can I use a corporate card to fund international transfers?",
        answer: "Yes, corporate or business cards are accepted. Please ensure the name on the card matches your business account details for smooth processing."
      },
      {
        question: "Will the recipient see my full card number or wallet ID?",
        answer: "No. All sensitive sender information is encrypted and never shared. The recipient only sees your name and the amount received."
      },
      {
        question: "Can I use my card to fund a transfer while traveling abroad?",
        answer: "Yes, but make sure your card is enabled for international transactions and 3D Secure (3DS) authentication. Local card rules may apply."
      },
      {
        question: "Do I earn cashback or points when paying with a credit card?",
        answer: "That depends on your card issuer's terms. Some providers do offer points or cashback for money transfer transactions."
      },
      {
        question: "Can I use a virtual card from my bank to make a transfer?",
        answer: "Yes, as long as your virtual card is enabled for international online transactions and 3D Secure (3DS), it should work like a physical card."
      },
      {
        question: "Can I support card scanning via camera in your mobile app?",
        answer: "Yes, on supported devices you can scan your card instead of typing numbers manually — making setup quicker and safer."
      },
      {
        question: "Do you support India's UPI or BHIM payments for FX transfers?",
        answer: "Currently, UPI is only supported for local Indian transfers. For outbound or inbound international transfers, we use bank wires and wallet partners like Paytm."
      },
      {
        question: "Do you support EU PSD2 Open Banking payments instead of cards?",
        answer: "Yes, in Europe, you can link your bank account securely using PSD2-compliant Open Banking APIs to fund transfers without a card."
      }
    ]
  },
  {
    id: "support",
    name: "Customer Support",
    faqs: [
      {
        question: "How can I contact customer service?",
        answer: "You can reach us via phone, email, WhatsApp Business or live chat. Visit our Contact Us page for full details."
      },
      {
        question: "What are your customer support hours?",
        answer: "Our support team is available Monday to Saturday, 9AM – 17:30PM UK Time."
      },
      {
        question: "What if I need help outside of business hours?",
        answer: "We offer 24/7 online support via chat and email. Phone support is available during business hours."
      },
      {
        question: "Do you have multilingual support?",
        answer: "Yes, our support team can assist you in multiple languages depending on availability."
      },
      {
        question: "Where are your offices located?",
        answer: "Our headquarters are located in [City/Country], with additional offices or partners in key markets globally."
      },
      {
        question: "Can someone help me with my first transfer?",
        answer: "Yes, our support team or your dedicated account manager can walk you through the entire process step-by-step."
      },
      {
        question: "What should I do if I don't understand some FX terms?",
        answer: "We offer a glossary and educational resources in our Help Center to help you learn about exchange rates, fees, and financial terminology."
      },
      {
        question: "Can I suggest a feature or request a new currency?",
        answer: "Yes! We actively collect customer feedback to improve our platform. You can submit ideas through our Help Center or account manager."
      },
      {
        question: "How often do you update your platform?",
        answer: "We deploy regular updates to enhance security, add features, and improve performance. Release notes are shared on our blog."
      },
      {
        question: "Do you offer live chat support for issues with wallets or cards?",
        answer: "Yes, our support team is available 24/7 via live chat, especially for issues related to payment failures or wallet errors."
      }
    ]
  },
  {
    id: "technical",
    name: "Technical & Features",
    faqs: [
      {
        question: "What is a foreign exchange (FX) service?",
        answer: "FX services allow you to convert one currency into another, typically for international transfers or business transactions."
      },
      {
        question: "Do I need a bank account to use your service?",
        answer: "In most cases, yes. You will need a valid bank account to fund your transfer and for the recipient to receive the money."
      },
      {
        question: "What is a SWIFT code, and why do I need it?",
        answer: "A SWIFT code is a unique identifier for banks globally. It ensures your money reaches the correct financial institution abroad."
      },
      {
        question: "Can I send money to a bank that doesn't use SWIFT?",
        answer: "Yes, in some countries, we use local payment rails like SEPA, ACH, or mobile money, which don't require SWIFT codes."
      },
      {
        question: "What if the receiving bank rejects my transfer?",
        answer: "If a bank rejects your payment, we will notify you and refund the amount, minus any third-party fees incurred."
      },
      {
        question: "Do you offer multi-currency accounts?",
        answer: "Yes, we provide virtual accounts in multiple currencies so you can receive and hold funds without immediate conversion."
      },
      {
        question: "Can you integrate your service into my app and accept card or wallet payments?",
        answer: "Yes, our developer API allows you to offer card-funded international transfers and wallet payouts from within your own app."
      },
      {
        question: "Can I trigger automatic wallet top-ups via webhook?",
        answer: "Yes. Use our automation tools to trigger top-ups or transfers based on account thresholds or business workflows."
      },
      {
        question: "Do you support cryptocurrency transfers?",
        answer: "At this time, we do not support sending or receiving cryptocurrency. All transactions are conducted in fiat currencies."
      },
      {
        question: "Can I make payments directly to a foreign supplier's bank account?",
        answer: "Yes, you can make direct business payments to international bank accounts via our secure platform."
      },
      {
        question: "Is your platform compatible with screen readers or keyboard navigation?",
        answer: "Yes, our web and app interfaces are WCAG 2.1 compliant and optimized for assistive tech."
      },
      {
        question: "Can I use voice commands to check rates or start a transfer?",
        answer: "Voice support is available in beta. You can ask things like, 'What's the USD to EUR rate today?' on supported devices."
      },
      {
        question: "Is there a browser extension or widget for quick transfers?",
        answer: "Yes, we offer a Chrome/Edge extension that allows you to initiate transfers and monitor rates without opening the full site."
      },
      {
        question: "Can I use biometric authentication to log in?",
        answer: "Yes, our app supports biometric authentication (Face ID, fingerprint) for faster and more secure access."
      },
      {
        question: "Is there a dark mode for your app?",
        answer: "Yes, dark mode is available in app settings for a better low-light experience."
      },
      {
        question: "Can I start a transfer on my laptop and complete it on my phone?",
        answer: "Yes. Your session syncs across devices. If you're logged into the same account, your draft or pending transfer will appear on any device."
      }
    ]
  },
  {
    id: "troubleshooting",
    name: "Troubleshooting",
    faqs: [
      {
        question: "What if the recipient claims they didn't receive the funds?",
        answer: "If the transfer shows as completed on our end, we'll initiate a trace with our partner bank. We may request documents to help investigate and resolve the issue."
      },
      {
        question: "Can I reverse a transfer after it's completed?",
        answer: "Unfortunately, once a transfer is completed and settled, it cannot be reversed. Please double-check all details before confirming."
      },
      {
        question: "My transfer failed. Will I be refunded?",
        answer: "Yes, if the transfer fails for any reason (e.g. incorrect account details, regulatory issue), the funds will be returned to your original payment method."
      },
      {
        question: "Why is there a hold on my card transaction?",
        answer: "Some card issuers place a temporary hold or pre-authorization for security. This typically clears within a few business days."
      },
      {
        question: "My card was charged but the transfer didn't go through. What happens now?",
        answer: "This is usually a pre-authorization or failed transaction. The amount will be released by your bank shortly. Contact support if it remains pending."
      },
      {
        question: "My digital wallet is showing a different amount than what I sent — why?",
        answer: "Some wallets deduct fees or convert automatically to the local currency. Check the wallet provider's fee structure or FX rate."
      },
      {
        question: "Why does my saved card work one day and fail the next?",
        answer: "Bank declines can vary due to fraud checks, daily limits, or network issues. Try a different card or contact your issuer for clarity."
      },
      {
        question: "I saw an unfamiliar card listed in my account — what should I do?",
        answer: "Immediately remove the card and contact support. You can also freeze your account from the security tab in case of unauthorized access."
      },
      {
        question: "I entered the wrong card billing address — what should I do?",
        answer: "If the billing address doesn't match, your card transaction may be declined. Update it under 'Payment Methods' and retry the transfer."
      },
      {
        question: "Can a recipient wallet expire or become inactive before they collect funds?",
        answer: "Yes — some wallets deactivate if unused. If the funds are unclaimed, they'll bounce back and we'll notify you automatically."
      },
      {
        question: "Why does the wallet option disappear sometimes during checkout?",
        answer: "We hide unavailable options in real time based on location, time of day, or known service interruptions from wallet providers."
      },
      {
        question: "Why is my wallet payment taking longer during local holidays?",
        answer: "Wallet processing in some countries pauses during national holidays or weekends. Funds will resume movement on the next business day."
      },
      {
        question: "What if my saved card expires?",
        answer: "We'll notify you before expiration. If the card is expired during a scheduled transfer, the payment will fail and you'll be alerted."
      },
      {
        question: "Can I get notified if my card fails during an automated transfer?",
        answer: "Yes, you'll receive real-time alerts via email or push notification. You can also enable fallback payment options in your settings."
      }
    ]
  },
  {
    id: "additional",
    name: "Additional Information",
    faqs: [
      {
        question: "Do I need to declare FX transfers for tax purposes?",
        answer: "In some countries, large international transfers may need to be reported. Please consult a tax advisor for local requirements."
      },
      {
        question: "Will I receive a receipt or transaction summary?",
        answer: "Yes, we email a digital receipt after each transfer, and you can download full transaction histories from your account dashboard."
      },
      {
        question: "Can you provide documentation for audit or accounting purposes?",
        answer: "Certainly. We can generate exportable statements and compliance-ready reports for your finance team or auditors."
      },
      {
        question: "Do you offer an affiliate or referral program?",
        answer: "Yes, we offer commissions or incentives for partners who refer individual or business clients to our platform."
      },
      {
        question: "Can you integrate with my business via API?",
        answer: "Yes, our API allows direct integration for automated payments, real-time FX quotes, and transaction tracking."
      },
      {
        question: "Do you have white-label or branded solutions?",
        answer: "For enterprise clients, we offer white-label solutions that allow you to provide FX services under your own brand."
      },
      {
        question: "Do you support ethical or socially responsible business practices?",
        answer: "Yes, we follow strict compliance, anti-corruption, and fair-pricing policies. We also support nonprofit clients at discounted rates."
      },
      {
        question: "Is your company carbon-neutral or environmentally conscious?",
        answer: "We strive to reduce our environmental impact through digital-only operations and partnerships with green-certified data centers."
      },
      {
        question: "Can you handle international tuition payments for students?",
        answer: "Yes, we can send funds directly to universities or student housing providers, with references to ensure proper allocation."
      },
      {
        question: "Do you offer a loyalty program or bonuses for frequent users?",
        answer: "Yes, you may qualify for reduced fees or better FX rates after consistent use. Business accounts can also access tiered pricing."
      },
      {
        question: "Can I refer a friend and earn wallet credit or fee discounts?",
        answer: "Yes! Share your referral code and earn wallet credit or discounts when someone signs up and sends money using your link."
      },
      {
        question: "Can I download a monthly or annual statement for my transfers?",
        answer: "Yes, go to 'Transaction History' and filter by date or currency to export a PDF or CSV file."
      },
      {
        question: "Will my statement show how I paid (card, wallet, etc.)?",
        answer: "Yes, each transaction entry includes the funding method, amount, and FX rate used."
      },
      {
        question: "Do you provide tax-compliant receipts for business transfers?",
        answer: "Yes, we provide downloadable invoices and receipts with transaction IDs, FX breakdowns, and your business details."
      }
    ]
  }
];

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const container = useRef(null);

  const currentCategory = faqCategories.find(cat => cat.id === activeCategory);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  useGSAP(() => {
    // Category buttons
    gsap.fromTo(".category-btn",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".category-btn",
          start: "top 85%",
        }
      }
    );

    // FAQ items
    ScrollTrigger.batch(".faq-item", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      },
      start: "top 85%",
    });
  }, { scope: container });

  useLayoutEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const filteredFAQs = currentCategory?.faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main ref={container} className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-12">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Resources</span>
              <span>/</span>
              <span className="text-white font-medium">FAQs</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Frequently Asked
              <br />
              <span className="text-white/90">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Find answers to common questions about our services, transfers, and more.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Search */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for answers..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#AE0059] focus:border-transparent text-gray-900 placeholder-gray-400 bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`category-btn px-6 py-3 rounded-lg font-semibold transition-all ${
                    activeCategory === category.id
                      ? "bg-[#AE0059] text-white"
                      : "bg-white border border-gray-200 text-gray-700 hover:border-[#AE0059]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                {currentCategory?.name}
              </h2>
              <p className="text-gray-600 mt-2">
                {filteredFAQs?.length} {filteredFAQs?.length === 1 ? 'question' : 'questions'} in this category
              </p>
            </div>

            {filteredFAQs && filteredFAQs.length > 0 ? (
              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => (
                  <div
                    key={index}
                    className="faq-item bg-white rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-bold text-gray-900 pr-4">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                          openFAQ === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFAQ === index && (
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">No FAQs found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Our support team is here to help. Get in touch and we'll respond within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/contact/contact-us">
                  Contact Support
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/developers/get-started">
                  Developer Docs
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

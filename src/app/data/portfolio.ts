export const projects = [
  {
    icon: 'exchange',
    title: 'FX trading',
    summary: 'I led three engineers building limit orders and price alerts. Our order flow needs ',
    impact: '40% fewer API calls',
    suffix: ' than the original.',
    detail:
      'I worked with product owners to simplify the order form and led the architecture reviews. We moved triggers to Kafka and used idempotency keys so retrying a request wouldn’t place a second order.',
    stack: 'Java · Spring Boot · Angular · MariaDB · Kafka',
  },
  {
    icon: 'key',
    title: 'Single sign-on',
    summary: 'I co-architected a platform supporting up to ',
    impact: '200,000 concurrent sessions',
    suffix: ', saving six figures a year in vendor fees.',
    detail:
      'I led the migration of 34 external applications. We moved them one at a time, routing sign-ins through Spring Cloud Gateway based on each application’s migration status.',
    stack: 'OAuth 2.0 · OIDC · SAML · Spring Cloud Gateway',
  },
  {
    icon: 'layers',
    title: 'Micro frontends',
    summary: 'I built an Angular architecture that lets teams across ',
    impact: '5+ workstreams',
    suffix: ' ship features independently.',
    detail:
      'Previously, a single feature release meant updating the shared application. Teams can now deploy their own modules without rebuilding or retesting the entire frontend.',
    stack: 'Angular · Module Federation · Nginx',
  },
];

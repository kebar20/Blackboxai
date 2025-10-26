import { PrismaClient, SubscriptionStatus, UserRole, UserStatus } from '@prisma/client';
import { env } from '../src/lib/env.js';

const prisma = new PrismaClient();

async function seedPlans() {
  const plans = [
    {
      name: 'Free',
      code: 'free',
      description: 'Get started with basic product tracking features.',
      priceMonthly: '0',
      priceYearly: '0',
      stripePriceId: null,
      stripeProductId: null
    },
    {
      name: 'Standard',
      code: 'standard',
      description: 'Unlock advanced tracking and alerting capabilities.',
      priceMonthly: '19.00',
      priceYearly: '190.00',
      stripePriceId: env.stripePriceStandard ?? null,
      stripeProductId: null
    },
    {
      name: 'Pro',
      code: 'pro',
      description: 'Full access for teams monitoring complex catalogs.',
      priceMonthly: '49.00',
      priceYearly: '490.00',
      stripePriceId: env.stripePricePro ?? null,
      stripeProductId: null
    }
  ];

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { code: plan.code },
      update: {
        name: plan.name,
        description: plan.description,
        priceMonthly: plan.priceMonthly,
        priceYearly: plan.priceYearly,
        stripePriceId: plan.stripePriceId,
        stripeProductId: plan.stripeProductId,
        isActive: true
      },
      create: {
        name: plan.name,
        code: plan.code,
        description: plan.description,
        priceMonthly: plan.priceMonthly,
        priceYearly: plan.priceYearly,
        stripePriceId: plan.stripePriceId,
        stripeProductId: plan.stripeProductId
      }
    });
  }
}

async function seedAdminUser() {
  const email = env.adminDefaultEmail ?? 'admin@example.com';
  const fullName = env.adminDefaultName ?? 'Platform Admin';

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      fullName,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE
    },
    create: {
      email,
      fullName,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE
    }
  });

  const proPlan = await prisma.plan.findUnique({ where: { code: 'pro' } });

  if (proPlan) {
    await prisma.subscription.upsert({
      where: {
        userId_planId: {
          userId: user.id,
          planId: proPlan.id
        }
      },
      update: {
        status: SubscriptionStatus.ACTIVE
      },
      create: {
        userId: user.id,
        planId: proPlan.id,
        status: SubscriptionStatus.ACTIVE
      }
    });
  }
}

async function seedDomainRule() {
  const domainRule = await prisma.domainRule.upsert({
    where: { domain: 'example.com' },
    update: {
      description: 'Sample rule demonstrating how selectors can be stored for a domain.'
    },
    create: {
      domain: 'example.com',
      description: 'Sample rule demonstrating how selectors can be stored for a domain.'
    }
  });

  const version = await prisma.domainRuleVersion.upsert({
    where: {
      ruleId_revision: {
        ruleId: domainRule.id,
        revision: 1
      }
    },
    update: {
      selector: 'meta[name="price"]',
      notes: 'Looks for a meta tag containing current price information.',
      publishedAt: new Date()
    },
    create: {
      ruleId: domainRule.id,
      revision: 1,
      selector: 'meta[name="price"]',
      notes: 'Looks for a meta tag containing current price information.',
      publishedAt: new Date()
    }
  });

  await prisma.domainRule.update({
    where: { id: domainRule.id },
    data: {
      latestVersion: { connect: { id: version.id } }
    }
  });
}

async function main() {
  await seedPlans();
  await seedAdminUser();
  await seedDomainRule();
}

main()
  .then(() => {
    console.info('Database seeded successfully.');
  })
  .catch((error) => {
    console.error('Seeding database failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

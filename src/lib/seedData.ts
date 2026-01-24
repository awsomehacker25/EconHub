import { ref, set } from 'firebase/database';
import { database } from './firebase';
import { Course } from './types';

const coursesData: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: "Microeconomics",
    description: "Study consumer behavior, market structures, and the allocation of resources in individual markets.",
    icon: "TrendingUp",
    color: "bg-blue-50 text-blue-600",
    level: "Intermediate",
    duration: "8 weeks",
    lessonCount: 24,
    enrolled: 1247,
    category: "Core Economics",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "micro-1",
        title: "Introduction to Microeconomics",
        description: "Learn the fundamental concepts of microeconomics and consumer choice theory.",
        duration: 45,
        content: `# Introduction to Microeconomics

Microeconomics is the study of how individuals and firms make decisions regarding the allocation of scarce resources. It examines how consumers make choices about what to buy, how firms decide what to produce, and how markets coordinate these decisions through the price system.

At its core, microeconomics explores the behavior of individual economic agents. Consumers face budget constraints and must make trade-offs between different goods and services. Firms aim to maximize profits by choosing optimal combinations of inputs and outputs. Markets serve as the mechanism that brings these decisions together, determining prices and quantities through the interaction of supply and demand.

The field builds on several key assumptions about human behavior. People are assumed to be rational, meaning they make decisions that maximize their utility or satisfaction. They have complete information about available options and their preferences are consistent and transitive. While these assumptions are often relaxed in more advanced analysis, they provide a useful starting point for understanding economic decision-making.

Microeconomics provides the foundation for understanding how individual choices aggregate to determine market outcomes. It helps explain why some goods are expensive while others are cheap, why some industries thrive while others struggle, and how government policies can affect economic welfare.`,
        order: 1,
        quiz: {
          id: "micro-1-quiz",
          title: "Introduction to Microeconomics Quiz",
          questions: [
            {
              id: "q1",
              question: "What is the primary focus of microeconomics?",
              options: ["National economic growth", "Individual decision-making and markets", "Government fiscal policy", "International trade"],
              correctAnswer: 1,
              explanation: "Microeconomics focuses on individual economic agents and how they make decisions in markets."
            },
            {
              id: "q2",
              question: "Which of the following is a key assumption in basic microeconomic models?",
              options: ["People always act irrationally", "Consumers have unlimited budgets", "Individuals make rational decisions", "Firms never maximize profits"],
              correctAnswer: 2,
              explanation: "Basic microeconomic models assume that individuals are rational decision-makers who maximize their utility or profits."
            },
            {
              id: "q3",
              question: "What role do markets play in microeconomics?",
              options: ["They set government regulations", "They coordinate individual decisions through prices", "They determine tax rates", "They control resource allocation directly"],
              correctAnswer: 1,
              explanation: "Markets coordinate the decisions of consumers and firms through the price system, determining what gets produced and consumed."
            }
          ]
        }
      },
      {
        id: "micro-2",
        title: "Supply and Demand",
        description: "Understand the forces that determine prices and quantities in markets.",
        duration: 50,
        content: `# Supply and Demand

The supply and demand model is the cornerstone of market economics, explaining how prices and quantities are determined in competitive markets. Demand represents the willingness and ability of consumers to purchase goods and services at different prices. Supply represents the willingness and ability of producers to offer goods and services at different prices.

Demand curves slope downward because as prices fall, consumers are willing to buy more of a good, holding other factors constant. This relationship is captured by the law of demand. Several factors can shift the demand curve, including changes in consumer income, prices of related goods, consumer tastes, expectations, and the number of buyers in the market.

Supply curves typically slope upward because producers are willing to supply more at higher prices, all else equal. The law of supply states that there is a positive relationship between price and quantity supplied. Supply shifts can occur due to changes in input prices, technology, expectations, number of sellers, and government policies.

Market equilibrium occurs where the quantity demanded equals the quantity supplied. At this point, there is no tendency for price to change unless an external shock occurs. When markets are in disequilibrium, either surplus or shortage conditions exist, creating pressure for prices to adjust until equilibrium is restored.

Understanding supply and demand is crucial for analyzing how markets respond to various economic events, from changes in consumer preferences to shifts in production costs.`,
        order: 2,
        quiz: {
          id: "micro-2-quiz",
          title: "Supply and Demand Quiz",
          questions: [
            {
              id: "q1",
              question: "According to the law of demand, as price increases:",
              options: ["Quantity demanded increases", "Quantity demanded decreases", "Quantity supplied increases", "Quantity supplied decreases"],
              correctAnswer: 1,
              explanation: "The law of demand states that quantity demanded decreases as price increases, ceteris paribus."
            },
            {
              id: "q2",
              question: "Market equilibrium occurs when:",
              options: ["Supply equals demand", "Price is at its maximum", "Quantity is at its minimum", "Both supply and demand are zero"],
              correctAnswer: 0,
              explanation: "Equilibrium is reached when the quantity supplied equals the quantity demanded at a particular price."
            },
            {
              id: "q3",
              question: "Which of the following would shift the demand curve to the right?",
              options: ["Increase in price of the good", "Decrease in consumer income", "Increase in consumer income for a normal good", "Decrease in number of buyers"],
              correctAnswer: 2,
              explanation: "For normal goods, an increase in consumer income shifts the demand curve to the right."
            },
            {
              id: "q4",
              question: "A surplus in the market occurs when:",
              options: ["Quantity demanded exceeds quantity supplied", "Quantity supplied exceeds quantity demanded", "Price equals marginal cost", "Demand equals supply"],
              correctAnswer: 1,
              explanation: "A surplus exists when quantity supplied exceeds quantity demanded at the current price."
            }
          ]
        }
      },
      {
        id: "micro-3",
        title: "Market Equilibrium",
        description: "Analyze how markets reach equilibrium and respond to changes.",
        duration: 40,
        content: `# Market Equilibrium

Market equilibrium represents the point where the forces of supply and demand balance, resulting in a stable price and quantity. At equilibrium, the quantity that consumers want to buy exactly matches the quantity that producers want to sell. This balance occurs without any external intervention and represents the most efficient allocation of resources in a competitive market.

When markets are not in equilibrium, they experience either shortages or surpluses. A shortage occurs when quantity demanded exceeds quantity supplied at the current price, creating upward pressure on prices. Consumers compete for the limited supply, and prices rise until the market reaches equilibrium. Conversely, a surplus occurs when quantity supplied exceeds quantity demanded, putting downward pressure on prices as producers compete to sell their excess inventory.

The stability of equilibrium depends on the slopes of the supply and demand curves. If both curves are relatively flat, small shifts can cause large changes in price and quantity. If the curves are steep, markets are more stable and less responsive to shocks.

Equilibrium analysis helps economists understand how markets respond to various changes. A shift in demand or supply will move the market to a new equilibrium, with predictable effects on both price and quantity depending on which curve shifts and in which direction. This framework is essential for understanding market dynamics and predicting the effects of economic policies.`,
        order: 3,
        quiz: {
          id: "micro-3-quiz",
          title: "Market Equilibrium Quiz",
          questions: [
            {
              id: "q1",
              question: "What happens when a market is in equilibrium?",
              options: ["Prices are unstable", "Quantity demanded equals quantity supplied", "There is a shortage", "There is a surplus"],
              correctAnswer: 1,
              explanation: "Equilibrium occurs when quantity demanded equals quantity supplied at the prevailing price."
            },
            {
              id: "q2",
              question: "A shortage occurs when:",
              options: ["Quantity supplied exceeds quantity demanded", "Quantity demanded exceeds quantity supplied", "Price equals marginal cost", "Supply and demand curves intersect"],
              correctAnswer: 1,
              explanation: "A shortage exists when consumers want to buy more than producers are willing to sell at the current price."
            },
            {
              id: "q3",
              question: "If demand increases and supply remains constant, what happens to equilibrium price?",
              options: ["It decreases", "It increases", "It stays the same", "It becomes unstable"],
              correctAnswer: 1,
              explanation: "An increase in demand with constant supply leads to a higher equilibrium price and quantity."
            }
          ]
        }
      },
      {
        id: "micro-4",
        title: "Elasticity",
        description: "Measure how responsive quantity demanded or supplied is to price changes.",
        duration: 55,
        content: `# Elasticity

Elasticity measures how responsive one economic variable is to changes in another. Price elasticity of demand measures how much quantity demanded changes when price changes. Price elasticity of supply measures how much quantity supplied changes when price changes. Income elasticity shows how quantity demanded responds to changes in consumer income.

The price elasticity of demand is calculated as the percentage change in quantity demanded divided by the percentage change in price. If elasticity is greater than 1, demand is elastic; if less than 1, demand is inelastic; if exactly 1, demand is unit elastic. Elastic goods have more substitutes and are more responsive to price changes.

Several factors determine elasticity: availability of substitutes, proportion of income spent on the good, time horizon, and whether the good is a necessity or luxury. Goods with many substitutes tend to be more elastic, while necessities are often inelastic.

Cross-price elasticity measures how quantity demanded of one good responds to price changes in another good. Positive cross-elasticity indicates substitutes, while negative indicates complements.

Understanding elasticity is crucial for business pricing decisions and government policy. Firms use elasticity to set prices that maximize revenue, while policymakers consider elasticity when implementing taxes or subsidies.`,
        order: 4,
        quiz: {
          id: "micro-4-quiz",
          title: "Elasticity Quiz",
          questions: [
            {
              id: "q1",
              question: "If the price elasticity of demand is 0.5, demand is:",
              options: ["Perfectly elastic", "Elastic", "Inelastic", "Unit elastic"],
              correctAnswer: 2,
              explanation: "Elasticity less than 1 indicates inelastic demand, meaning quantity demanded is relatively unresponsive to price changes."
            },
            {
              id: "q2",
              question: "Which factor tends to make demand more elastic?",
              options: ["Longer time horizon", "Fewer substitutes", "Higher proportion of income", "Necessity goods"],
              correctAnswer: 0,
              explanation: "Over longer time periods, consumers can find substitutes, making demand more elastic."
            },
            {
              id: "q3",
              question: "Cross-price elasticity between two goods is positive. These goods are:",
              options: ["Complements", "Substitutes", "Independent", "Luxury goods"],
              correctAnswer: 1,
              explanation: "Positive cross-price elasticity indicates that the goods are substitutes - as the price of one rises, demand for the other increases."
            }
          ]
        }
      },
      {
        id: "micro-5",
        title: "Consumer Theory",
        description: "Explore how consumers make choices and maximize utility.",
        duration: 60,
        content: `# Consumer Theory

Consumer theory explains how individuals make choices to maximize their satisfaction or utility given limited budgets. The basic model assumes consumers have preferences that can be represented by a utility function, and they face budget constraints that limit their consumption possibilities.

The budget constraint shows all combinations of goods that a consumer can afford at given prices and income. It creates a boundary between affordable and unaffordable consumption bundles. The slope of the budget constraint equals the negative ratio of prices.

Consumers maximize utility subject to their budget constraint. The optimal choice occurs where the marginal rate of substitution equals the price ratio. This condition ensures that the consumer gets the most satisfaction possible given their spending power.

Indifference curves represent all combinations of goods that provide the same level of utility. They slope downward and are convex to the origin, reflecting the principle of diminishing marginal utility.

Income and substitution effects explain how consumption changes when prices change. The income effect shows how purchasing power changes, while the substitution effect shows how relative prices influence choices.

Consumer theory provides the foundation for understanding demand curves and market behavior, showing how individual optimization leads to predictable aggregate outcomes.`,
        order: 5,
        quiz: {
          id: "micro-5-quiz",
          title: "Consumer Theory Quiz",
          questions: [
            {
              id: "q1",
              question: "The optimal consumption choice occurs where:",
              options: ["Marginal utility equals price", "Marginal rate of substitution equals price ratio", "Total utility is maximized", "Budget is exhausted"],
              correctAnswer: 1,
              explanation: "Consumers maximize utility where the marginal rate of substitution equals the ratio of prices."
            },
            {
              id: "q2",
              question: "Indifference curves slope downward because:",
              options: ["Prices are always falling", "Consumers prefer more to less", "Goods are perfect substitutes", "Income is unlimited"],
              correctAnswer: 1,
              explanation: "Indifference curves slope downward because consumers always prefer more of both goods to less."
            },
            {
              id: "q3",
              question: "The substitution effect shows:",
              options: ["How income changes affect consumption", "How relative prices affect consumption", "How total utility changes", "How budget constraints shift"],
              correctAnswer: 1,
              explanation: "The substitution effect isolates how changes in relative prices influence consumption choices."
            }
          ]
        }
      }
    ]
  },
  {
    title: "Macroeconomics",
    description: "Understand national economies, GDP, inflation, unemployment, and fiscal & monetary policies.",
    icon: "Calculator",
    color: "bg-green-50 text-green-600",
    level: "Intermediate",
    duration: "10 weeks",
    lessonCount: 28,
    enrolled: 982,
    category: "Core Economics",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "macro-1",
        title: "Introduction to Macroeconomics",
        description: "Overview of macroeconomic concepts and the circular flow of income.",
        duration: 45,
        content: `# Introduction to Macroeconomics

Macroeconomics studies the economy as a whole, focusing on aggregate economic variables and their relationships. While microeconomics examines individual markets and decision-making, macroeconomics looks at the big picture: national output, employment, inflation, and economic growth.

Key macroeconomic variables include Gross Domestic Product (GDP), which measures the total value of all final goods and services produced within a country's borders in a specific time period. Unemployment rate tracks the percentage of the labor force actively seeking work but unable to find it. Inflation measures the rate at which the general level of prices rises, eroding purchasing power.

The circular flow model illustrates how money and goods flow through the economy. Households provide labor to firms and consume goods and services. Firms produce goods and hire labor. Government collects taxes and provides public services. Financial markets facilitate saving and investment. This interconnected system shows how different sectors of the economy interact.

Macroeconomic goals typically include economic growth, price stability, full employment, and balance of payments equilibrium. Governments use fiscal policy (taxation and spending) and monetary policy (control of money supply and interest rates) to achieve these objectives. Understanding these relationships is crucial for analyzing economic performance and policy effectiveness.`,
        order: 1,
        quiz: {
          id: "macro-1-quiz",
          title: "Introduction to Macroeconomics Quiz",
          questions: [
            {
              id: "q1",
              question: "What is the primary focus of macroeconomics?",
              options: ["Individual consumer behavior", "The economy as a whole", "Single firm operations", "Local market analysis"],
              correctAnswer: 1,
              explanation: "Macroeconomics studies aggregate economic variables and the economy as a whole."
            },
            {
              id: "q2",
              question: "Which of the following is NOT a key macroeconomic variable?",
              options: ["Gross Domestic Product", "Unemployment rate", "Inflation", "Individual firm profits"],
              correctAnswer: 3,
              explanation: "Individual firm profits are a microeconomic concept, not a macroeconomic aggregate."
            },
            {
              id: "q3",
              question: "The circular flow model shows:",
              options: ["How money flows in one direction", "Interconnections between economic sectors", "Only government spending", "Only household consumption"],
              correctAnswer: 1,
              explanation: "The circular flow model illustrates how households, firms, government, and financial markets interact."
            }
          ]
        }
      },
      {
        id: "macro-2",
        title: "Measuring Economic Performance",
        description: "Learn about GDP, GNP, and other measures of economic output.",
        duration: 50,
        content: `# Measuring Economic Performance

Gross Domestic Product (GDP) is the most comprehensive measure of economic activity, representing the total value of all final goods and services produced within a country's borders in a specific time period. GDP can be measured using three approaches: the expenditure approach (total spending), the income approach (total income), and the value-added approach (sum of value added at each stage of production).

The expenditure approach calculates GDP as the sum of consumption, investment, government spending, and net exports (GDP = C + I + G + NX). Consumption includes household spending on goods and services. Investment includes business spending on capital goods and inventory changes. Government spending covers all government purchases. Net exports account for the difference between exports and imports.

Real GDP adjusts nominal GDP for inflation, providing a more accurate measure of economic growth. GDP per capita divides total GDP by population, allowing comparisons of living standards across countries and over time. Gross National Product (GNP) measures the output of a country's citizens regardless of location, while GDP measures output within borders.

Limitations of GDP include its failure to account for non-market activities, environmental degradation, income distribution, and quality of life factors. Despite these shortcomings, GDP remains the primary indicator of economic performance and is closely watched by policymakers and investors.`,
        order: 2,
        quiz: {
          id: "macro-2-quiz",
          title: "Measuring Economic Performance Quiz",
          questions: [
            {
              id: "q1",
              question: "GDP measures:",
              options: ["Total income of all citizens", "Total value of final goods and services produced within borders", "Total wealth of a country", "Total exports minus imports"],
              correctAnswer: 1,
              explanation: "GDP measures the total value of all final goods and services produced within a country's borders in a specific period."
            },
            {
              id: "q2",
              question: "The expenditure approach calculates GDP as:",
              options: ["C + I + G + NX", "Wages + Profits + Interest + Rent", "Value added at each production stage", "Total assets minus total liabilities"],
              correctAnswer: 0,
              explanation: "The expenditure approach sums consumption, investment, government spending, and net exports."
            },
            {
              id: "q3",
              question: "Real GDP differs from nominal GDP by:",
              options: ["Including only domestic production", "Adjusting for inflation", "Excluding government spending", "Focusing only on exports"],
              correctAnswer: 1,
              explanation: "Real GDP adjusts nominal GDP for price changes to show actual economic growth."
            }
          ]
        }
      },
      {
        id: "macro-3",
        title: "Inflation and Unemployment",
        description: "Understand the causes and consequences of inflation and unemployment.",
        duration: 55,
        content: `# Inflation and Unemployment

Inflation represents the sustained increase in the general price level of goods and services in an economy over time. It erodes purchasing power and creates uncertainty. Deflation, the opposite of inflation, occurs when prices fall persistently. The Consumer Price Index (CPI) and Producer Price Index (PPI) are commonly used to measure inflation.

Demand-pull inflation occurs when aggregate demand grows faster than aggregate supply, often during economic booms. Cost-push inflation results from increases in production costs, such as rising wages or raw material prices. Built-in inflation, or wage-price spiral, happens when workers demand higher wages to keep up with rising prices.

Unemployment measures the percentage of the labor force that is actively seeking employment but unable to find work. Frictional unemployment occurs during job transitions. Structural unemployment results from mismatches between worker skills and job requirements. Cyclical unemployment fluctuates with the business cycle.

The Phillips curve suggests an inverse relationship between inflation and unemployment in the short run. However, the long-run Phillips curve is vertical, indicating that there is no permanent trade-off between inflation and unemployment. The natural rate of unemployment represents the lowest sustainable unemployment rate consistent with stable inflation.

Both inflation and unemployment have significant economic and social costs. Moderate inflation can stimulate economic activity, but high inflation distorts decision-making. Unemployment causes lost output and human suffering.`,
        order: 3,
        quiz: {
          id: "macro-3-quiz",
          title: "Inflation and Unemployment Quiz",
          questions: [
            {
              id: "q1",
              question: "Demand-pull inflation occurs when:",
              options: ["Production costs increase", "Aggregate demand exceeds aggregate supply", "Workers demand higher wages", "Interest rates rise"],
              correctAnswer: 1,
              explanation: "Demand-pull inflation happens when aggregate demand grows faster than the economy's ability to produce."
            },
            {
              id: "q2",
              question: "Which type of unemployment is associated with business cycles?",
              options: ["Frictional", "Structural", "Cyclical", "Seasonal"],
              correctAnswer: 2,
              explanation: "Cyclical unemployment rises during recessions and falls during expansions."
            },
            {
              id: "q3",
              question: "The long-run Phillips curve suggests:",
              options: ["High inflation always reduces unemployment", "There is no trade-off between inflation and unemployment", "Unemployment can be eliminated with enough inflation", "Inflation and unemployment are positively related"],
              correctAnswer: 1,
              explanation: "The long-run Phillips curve is vertical, indicating no permanent trade-off between inflation and unemployment."
            }
          ]
        }
      },
      {
        id: "macro-4",
        title: "Fiscal Policy",
        description: "Learn about government spending and taxation policies.",
        duration: 50,
        content: `# Fiscal Policy

Fiscal policy refers to the use of government spending and taxation to influence economic activity. Expansionary fiscal policy increases aggregate demand through higher government spending or lower taxes, while contractionary fiscal policy reduces aggregate demand through lower spending or higher taxes.

Government spending includes purchases of goods and services, transfer payments, and interest on the national debt. Transfer payments, such as unemployment benefits and Social Security, redistribute income but do not directly increase aggregate demand. Automatic stabilizers, like progressive taxation and unemployment insurance, automatically adjust fiscal policy in response to economic conditions.

The government budget can be balanced, in surplus, or in deficit. A budget deficit occurs when government spending exceeds tax revenue. Deficits can be financed through borrowing, which increases the national debt. While deficits can stimulate economic growth during recessions, excessive debt can crowd out private investment and raise interest rates.

The multiplier effect explains how changes in government spending or taxes affect overall economic activity. An initial increase in government spending creates income for businesses and workers, who then spend a portion of that income, creating a chain reaction. The size of the multiplier depends on the marginal propensity to consume and tax rates.

Fiscal policy faces challenges including recognition lags, implementation lags, and political constraints. Despite these limitations, it remains a powerful tool for managing economic fluctuations and promoting long-term growth.`,
        order: 4,
        quiz: {
          id: "macro-4-quiz",
          title: "Fiscal Policy Quiz",
          questions: [
            {
              id: "q1",
              question: "Expansionary fiscal policy involves:",
              options: ["Higher taxes and lower spending", "Lower taxes and higher spending", "Balanced budget", "No change in government spending"],
              correctAnswer: 1,
              explanation: "Expansionary fiscal policy increases aggregate demand through tax cuts or spending increases."
            },
            {
              id: "q2",
              question: "The multiplier effect refers to:",
              options: ["How taxes reduce economic activity", "How initial spending changes lead to larger total changes", "How government debt grows", "How interest rates affect spending"],
              correctAnswer: 1,
              explanation: "The multiplier shows how an initial change in spending creates a chain reaction of additional spending."
            },
            {
              id: "q3",
              question: "Automatic stabilizers include:",
              options: ["Discretionary tax changes", "Progressive taxation and unemployment benefits", "Changes in interest rates", "Government infrastructure spending"],
              correctAnswer: 1,
              explanation: "Automatic stabilizers adjust automatically with economic conditions without requiring new legislation."
            }
          ]
        }
      },
      {
        id: "macro-5",
        title: "Monetary Policy",
        description: "Understand how central banks control money supply and interest rates.",
        duration: 55,
        content: `# Monetary Policy

Monetary policy involves the actions of a central bank to control the money supply and interest rates to achieve macroeconomic objectives. The primary goals are price stability, full employment, and economic growth. Central banks use various tools to implement monetary policy, including open market operations, discount rate changes, and reserve requirements.

Open market operations are the most frequently used tool, involving the buying and selling of government securities. When the central bank buys securities, it increases the money supply and lowers interest rates. Selling securities has the opposite effect. The federal funds rate, the interest rate at which banks lend to each other, serves as the primary policy target.

The discount rate is the interest rate at which commercial banks can borrow from the central bank. Lowering the discount rate encourages borrowing and increases the money supply. Reserve requirements determine the minimum amount of reserves banks must hold. Reducing requirements increases the money available for lending.

Monetary policy affects the economy through several channels. Lower interest rates reduce the cost of borrowing, encouraging consumption and investment. They also lower the value of the domestic currency, boosting exports. The quantity theory of money suggests that inflation results from excessive money supply growth relative to economic output.

Central bank independence is crucial for effective monetary policy. Independent central banks are less susceptible to political pressures and can focus on long-term price stability. However, monetary policy faces challenges including long and variable lags, uncertainty about economic conditions, and the zero lower bound on interest rates.`,
        order: 5,
        quiz: {
          id: "macro-5-quiz",
          title: "Monetary Policy Quiz",
          questions: [
            {
              id: "q1",
              question: "The most common monetary policy tool is:",
              options: ["Changing tax rates", "Open market operations", "Government spending", "Trade policy"],
              correctAnswer: 1,
              explanation: "Open market operations, buying and selling government securities, are the primary tool for implementing monetary policy."
            },
            {
              id: "q2",
              question: "When the central bank lowers interest rates:",
              options: ["It reduces inflation", "It stimulates economic activity", "It strengthens the currency", "It increases unemployment"],
              correctAnswer: 1,
              explanation: "Lower interest rates reduce borrowing costs, encouraging consumption and investment spending."
            },
            {
              id: "q3",
              question: "Central bank independence is important because:",
              options: ["It allows political control of interest rates", "It reduces accountability", "It prevents short-term political pressures from influencing policy", "It eliminates the need for fiscal policy"],
              correctAnswer: 2,
              explanation: "Independent central banks can focus on long-term goals like price stability without political interference."
            }
          ]
        }
      }
    ]
  },
  {
    title: "Econometrics",
    description: "Learn statistical methods for testing hypotheses and forecasting future economic trends.",
    icon: "Target",
    color: "bg-purple-50 text-purple-600",
    level: "Advanced",
    duration: "12 weeks",
    lessonCount: 20,
    enrolled: 756,
    category: "Advanced Topics",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "econ-1",
        title: "Introduction to Econometrics",
        description: "Learn the basics of statistical analysis in economics.",
        duration: 60,
        content: `# Introduction to Econometrics

Econometrics combines economic theory, mathematics, and statistical methods to analyze economic data and test economic hypotheses. It provides the tools economists use to quantify relationships, test theories, and make predictions about economic behavior.

The field emerged from the need to test economic theories with real-world data. Early economists like Irving Fisher and Ragnar Frisch developed statistical methods to analyze economic relationships. Modern econometrics uses sophisticated mathematical and computational techniques to handle complex economic problems.

Econometric analysis involves several key steps: formulating an economic model, specifying a statistical model, collecting and analyzing data, estimating parameters, and testing hypotheses. The goal is to make inferences about economic relationships while accounting for uncertainty and measurement error.

Econometrics plays a crucial role in policy analysis, business forecasting, and academic research. It helps policymakers evaluate the effects of economic policies and enables businesses to make informed decisions based on data-driven insights. Understanding econometric methods is essential for anyone serious about economic analysis.`,
        order: 1,
        quiz: {
          id: "econ-1-quiz",
          title: "Introduction to Econometrics Quiz",
          questions: [
            {
              id: "q1",
              question: "Econometrics combines which three fields?",
              options: ["Economics, mathematics, and statistics", "Economics, physics, and computer science", "Mathematics, statistics, and sociology", "Economics, history, and political science"],
              correctAnswer: 0,
              explanation: "Econometrics integrates economic theory with mathematical and statistical methods."
            },
            {
              id: "q2",
              question: "What is the primary goal of econometric analysis?",
              options: ["To create economic theories", "To test economic hypotheses with data", "To design economic policies", "To predict stock prices"],
              correctAnswer: 1,
              explanation: "Econometrics provides tools to test economic theories and quantify relationships using real data."
            },
            {
              id: "q3",
              question: "Which step comes first in econometric analysis?",
              options: ["Collecting data", "Formulating an economic model", "Estimating parameters", "Testing hypotheses"],
              correctAnswer: 1,
              explanation: "Econometric analysis begins with formulating an economic model based on theory."
            }
          ]
        }
      },
      {
        id: "econ-2",
        title: "Simple Linear Regression",
        description: "Understand the fundamentals of regression analysis.",
        duration: 65,
        content: `# Simple Linear Regression

Simple linear regression models the relationship between two variables: a dependent variable (Y) and an independent variable (X). The model assumes a linear relationship: Y = β₀ + β₁X + ε, where β₀ is the intercept, β₁ is the slope coefficient, and ε is the error term.

The slope coefficient β₁ measures how much Y changes when X increases by one unit. A positive β₁ indicates a positive relationship, while a negative β₁ indicates an inverse relationship. The intercept β₀ represents the value of Y when X equals zero.

Ordinary Least Squares (OLS) estimation minimizes the sum of squared residuals to find the best-fitting line. The method provides unbiased and efficient estimates under certain assumptions. These assumptions include linearity, independence of errors, homoscedasticity, and no multicollinearity.

R-squared measures the proportion of variance in Y explained by X. A higher R-squared indicates a better fit, but it doesn't prove causation. Correlation measures the strength and direction of the linear relationship between variables.

Regression analysis helps economists understand relationships like how education affects earnings or how interest rates influence investment. However, correlation doesn't imply causation, and omitted variable bias can lead to misleading results.`,
        order: 2,
        quiz: {
          id: "econ-2-quiz",
          title: "Simple Linear Regression Quiz",
          questions: [
            {
              id: "q1",
              question: "In the model Y = β₀ + β₁X + ε, β₁ represents:",
              options: ["The intercept", "The slope coefficient", "The error term", "The correlation coefficient"],
              correctAnswer: 1,
              explanation: "β₁ measures how much Y changes for a one-unit increase in X."
            },
            {
              id: "q2",
              question: "OLS estimation minimizes:",
              options: ["The sum of errors", "The sum of squared residuals", "The maximum error", "The correlation coefficient"],
              correctAnswer: 1,
              explanation: "Ordinary Least Squares minimizes the sum of squared differences between observed and predicted values."
            },
            {
              id: "q3",
              question: "R-squared measures:",
              options: ["The strength of correlation", "The proportion of variance explained", "The slope of the regression line", "The intercept value"],
              correctAnswer: 1,
              explanation: "R-squared indicates what proportion of the variation in Y is explained by X."
            }
          ]
        }
      },
      {
        id: "econ-3",
        title: "Multiple Regression Analysis",
        description: "Learn to analyze relationships between multiple variables.",
        duration: 70,
        content: `# Multiple Regression Analysis

Multiple regression extends simple linear regression to include multiple independent variables. The model takes the form: Y = β₀ + β₁X₁ + β₂X₂ + ... + βₖXₖ + ε. This allows economists to control for confounding factors and isolate the effect of specific variables.

The interpretation of coefficients changes in multiple regression. Each βᵢ represents the effect of Xᵢ on Y, holding all other variables constant. This ceteris paribus interpretation is crucial for policy analysis and causal inference.

Multicollinearity occurs when independent variables are highly correlated, making it difficult to separate their individual effects. It can lead to unstable coefficient estimates and inflated standard errors. Detecting multicollinearity involves examining correlation matrices and variance inflation factors.

Model specification is critical in multiple regression. Omitted variable bias occurs when relevant variables are excluded, leading to biased coefficient estimates. Including irrelevant variables increases variance but doesn't bias the estimates.

F-tests assess the overall significance of the model, testing whether all coefficients are jointly zero. T-tests evaluate individual coefficient significance. Adjusted R-squared accounts for the number of variables, providing a better measure of model fit.

Multiple regression enables sophisticated economic analysis, such as estimating demand functions, production functions, and the effects of policy interventions while controlling for multiple factors.`,
        order: 3,
        quiz: {
          id: "econ-3-quiz",
          title: "Multiple Regression Analysis Quiz",
          questions: [
            {
              id: "q1",
              question: "In multiple regression, each coefficient represents:",
              options: ["The total effect of all variables", "The effect holding other variables constant", "The correlation with the dependent variable", "The intercept value"],
              correctAnswer: 1,
              explanation: "Each coefficient shows the effect of that variable on Y, holding all other variables constant."
            },
            {
              id: "q2",
              question: "Multicollinearity occurs when:",
              options: ["Variables are perfectly correlated", "Independent variables are highly correlated", "The dependent variable has outliers", "The model has too few observations"],
              correctAnswer: 1,
              explanation: "Multicollinearity happens when independent variables are highly correlated with each other."
            },
            {
              id: "q3",
              question: "Omitted variable bias results from:",
              options: ["Including too many variables", "Excluding relevant variables", "Having too few observations", "Using the wrong functional form"],
              correctAnswer: 1,
              explanation: "Excluding relevant variables that affect both the dependent and independent variables causes bias."
            }
          ]
        }
      },
      {
        id: "econ-4",
        title: "Time Series Analysis",
        description: "Analyze economic data over time and handle autocorrelation.",
        duration: 75,
        content: `# Time Series Analysis

Time series data consists of observations collected at regular intervals over time. Economic examples include GDP, inflation rates, stock prices, and unemployment data. Time series analysis accounts for temporal dependencies that violate standard regression assumptions.

Autocorrelation occurs when error terms are correlated over time, violating the independence assumption. This leads to inefficient estimates and unreliable standard errors. The Durbin-Watson test detects autocorrelation, while Newey-West standard errors provide robust inference.

Stationarity is crucial for time series analysis. A stationary series has constant mean, variance, and autocovariance. Non-stationary series can lead to spurious regressions. Unit root tests like the Augmented Dickey-Fuller test check for stationarity.

ARIMA models (AutoRegressive Integrated Moving Average) are commonly used for forecasting. AR components model autocorrelation, I components handle non-stationarity through differencing, and MA components model moving average processes.

Cointegration analysis examines long-run relationships between non-stationary variables. If variables are cointegrated, they share a common stochastic trend and can be modeled using error correction models.

Time series methods are essential for economic forecasting, policy analysis, and understanding business cycles. They help economists predict economic trends and evaluate the effects of policy changes over time.`,
        order: 4,
        quiz: {
          id: "econ-4-quiz",
          title: "Time Series Analysis Quiz",
          questions: [
            {
              id: "q1",
              question: "Autocorrelation in time series data means:",
              options: ["Variables are correlated across equations", "Error terms are correlated over time", "Variables have unit roots", "The data is stationary"],
              correctAnswer: 1,
              explanation: "Autocorrelation occurs when error terms in different time periods are correlated."
            },
            {
              id: "q2",
              question: "A stationary time series has:",
              options: ["Changing mean and variance", "Constant mean, variance, and autocovariance", "Unit roots", "Spurious correlations"],
              correctAnswer: 1,
              explanation: "Stationary series have constant statistical properties over time."
            },
            {
              id: "q3",
              question: "ARIMA stands for:",
              options: ["AutoRegressive Integrated Moving Average", "Augmented Regression with Instrumental Methods", "Automatic Regression and Inference Model Analysis", "Advanced Regression for Investment Markets"],
              correctAnswer: 0,
              explanation: "ARIMA models combine autoregressive, integrated, and moving average components."
            }
          ]
        }
      },
      {
        id: "econ-5",
        title: "Econometric Applications",
        description: "Apply econometric methods to real economic problems.",
        duration: 80,
        content: `# Econometric Applications

Econometric methods are applied to diverse economic problems, from estimating demand curves to evaluating policy interventions. Instrumental variables address endogeneity, where explanatory variables are correlated with error terms. Natural experiments and quasi-experimental designs help establish causality.

Difference-in-differences compares changes over time between treatment and control groups. Regression discontinuity exploits sharp changes in treatment assignment. These methods help economists estimate causal effects in observational data.

Panel data methods analyze data with both cross-sectional and time dimensions. Fixed effects control for time-invariant unobserved heterogeneity. Random effects assume uncorrelated individual effects. Panel methods improve estimation efficiency and help control for omitted variables.

Limited dependent variable models handle situations where the dependent variable is binary, categorical, or censored. Logit and probit models estimate binary choice. Tobit models address censoring. These methods are crucial for analyzing labor market decisions and consumer choices.

Econometric applications extend to macroeconomics, finance, labor economics, and development economics. They inform policy decisions, business strategies, and academic research. Understanding both the power and limitations of econometric methods is essential for sound economic analysis.`,
        order: 5,
        quiz: {
          id: "econ-5-quiz",
          title: "Econometric Applications Quiz",
          questions: [
            {
              id: "q1",
              question: "Instrumental variables are used to address:",
              options: ["Multicollinearity", "Endogeneity", "Heteroscedasticity", "Non-stationarity"],
              correctAnswer: 1,
              explanation: "Instrumental variables help solve endogeneity problems where explanatory variables are correlated with errors."
            },
            {
              id: "q2",
              question: "Difference-in-differences compares:",
              options: ["Different groups at one time", "Changes over time between groups", "Time series for one variable", "Cross-sectional data"],
              correctAnswer: 1,
              explanation: "Difference-in-differences compares how outcomes change over time for treatment vs control groups."
            },
            {
              id: "q3",
              question: "Panel data has:",
              options: ["Only time dimension", "Only cross-sectional dimension", "Both time and cross-sectional dimensions", "Neither time nor cross-sectional"],
              correctAnswer: 2,
              explanation: "Panel data combines observations over time for multiple cross-sectional units."
            }
          ]
        }
      }
    ]
  },
  {
    title: "International Trade",
    description: "Explore global markets, trade policies, exchange rates, and international economic relations.",
    icon: "Users",
    color: "bg-orange-50 text-orange-600",
    level: "Intermediate",
    duration: "6 weeks",
    lessonCount: 18,
    enrolled: 543,
    category: "Applied Economics",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "trade-1",
        title: "Comparative Advantage",
        description: "Understand why countries trade and the benefits of specialization.",
        duration: 45,
        content: `# Comparative Advantage

Comparative advantage explains why countries engage in international trade even when one country can produce all goods more efficiently than another. Developed by David Ricardo, this principle shows that trade can benefit all parties by allowing specialization according to relative efficiencies.

Absolute advantage occurs when a country can produce a good using fewer resources than another country. Comparative advantage exists when a country can produce a good at a lower opportunity cost. Even if one country has absolute advantage in both goods, both countries can benefit from trade by specializing in their comparative advantage.

The opportunity cost of producing one good is the amount of another good that must be forgone. Countries should specialize in producing goods with the lowest opportunity cost. This leads to more efficient global production and higher consumption possibilities for all countries.

Trade allows countries to consume beyond their production possibilities frontier. By specializing and trading, countries can achieve consumption points that would be impossible without trade. The gains from trade are represented by the increase in consumption possibilities.

Comparative advantage provides the foundation for understanding international trade patterns and the benefits of globalization. It explains why developed and developing countries trade, and why protectionist policies can harm economic welfare.`,
        order: 1,
        quiz: {
          id: "trade-1-quiz",
          title: "Comparative Advantage Quiz",
          questions: [
            {
              id: "q1",
              question: "Comparative advantage is based on:",
              options: ["Absolute production capabilities", "Opportunity costs", "Total production quantities", "Resource endowments"],
              correctAnswer: 1,
              explanation: "Comparative advantage depends on which good has the lower opportunity cost of production."
            },
            {
              id: "q2",
              question: "Even if Country A has absolute advantage in both goods, trade can still benefit both countries if:",
              options: ["Country A produces everything", "Each specializes in their comparative advantage", "They both produce the same goods", "They avoid specialization"],
              correctAnswer: 1,
              explanation: "Trade benefits both countries when each specializes in what they do relatively better."
            },
            {
              id: "q3",
              question: "The gains from trade come from:",
              options: ["Higher prices", "Increased specialization and efficiency", "Reduced competition", "Government subsidies"],
              correctAnswer: 1,
              explanation: "Trade allows countries to specialize, leading to more efficient production and higher consumption."
            }
          ]
        }
      },
      {
        id: "trade-2",
        title: "Trade Policies and Tariffs",
        description: "Examine the effects of trade barriers and protectionism.",
        duration: 50,
        content: `# Trade Policies and Tariffs

Trade policies influence the flow of goods and services across borders. Tariffs are taxes on imported goods that increase their price and reduce import quantities. While tariffs generate revenue for governments, they create economic costs by distorting market prices and reducing efficiency.

The effects of tariffs include higher prices for consumers, reduced competition for domestic producers, and potential job losses in import-competing industries. However, tariffs also create winners: protected domestic industries gain market share, and governments collect tariff revenue.

Quotas limit the quantity of imports, creating similar effects to tariffs but without generating government revenue. Quotas often lead to rent-seeking behavior as importers compete for limited import licenses.

Free trade agreements reduce or eliminate trade barriers between participating countries. The European Union and NAFTA (now USMCA) are examples of successful trade agreements that have increased trade flows and economic integration.

The debate over trade policy centers on balancing the benefits of free trade against the costs of adjustment. While free trade maximizes global efficiency, it can create short-term disruptions for workers in import-competing industries. Effective policy addresses these adjustment costs through education, retraining, and social safety nets.`,
        order: 2,
        quiz: {
          id: "trade-2-quiz",
          title: "Trade Policies and Tariffs Quiz",
          questions: [
            {
              id: "q1",
              question: "A tariff on imports:",
              options: ["Increases consumer prices", "Decreases government revenue", "Increases import quantities", "Has no effect on domestic producers"],
              correctAnswer: 0,
              explanation: "Tariffs increase the price of imported goods, which raises prices for consumers."
            },
            {
              id: "q2",
              question: "Compared to tariffs, import quotas:",
              options: ["Generate more government revenue", "Create similar economic effects", "Always benefit consumers more", "Eliminate all trade"],
              correctAnswer: 1,
              explanation: "Quotas restrict import quantities like tariffs but don't generate government revenue."
            },
            {
              id: "q3",
              question: "Free trade agreements typically:",
              options: ["Increase trade barriers", "Reduce or eliminate trade barriers", "Create new tariffs", "Limit economic integration"],
              correctAnswer: 1,
              explanation: "Free trade agreements reduce barriers and promote economic integration between countries."
            }
          ]
        }
      },
      {
        id: "trade-3",
        title: "Exchange Rates and Balance of Payments",
        description: "Learn about foreign exchange markets and international payments.",
        duration: 55,
        content: `# Exchange Rates and Balance of Payments

Exchange rates determine the value of one currency in terms of another. A floating exchange rate is determined by market forces of supply and demand in foreign exchange markets. A fixed exchange rate is pegged to another currency or basket of currencies.

The balance of payments records all economic transactions between a country and the rest of the world. The current account includes trade in goods and services, income flows, and transfers. The capital account records investment flows. The financial account tracks changes in ownership of assets.

A current account deficit occurs when a country imports more than it exports. This can be financed by capital inflows or by running down foreign reserves. Persistent deficits may lead to exchange rate depreciation or reduced economic growth.

Purchasing power parity (PPP) suggests that exchange rates should adjust to equalize the price of identical goods across countries. While PPP provides a long-run anchor for exchange rates, short-run deviations are common due to trade barriers, transportation costs, and non-traded goods.

Exchange rate volatility affects international trade and investment. Fixed exchange rates provide stability but require intervention. Floating rates allow automatic adjustment but can create uncertainty. Many countries use managed floats, intervening occasionally to smooth excessive fluctuations.`,
        order: 3,
        quiz: {
          id: "trade-3-quiz",
          title: "Exchange Rates and Balance of Payments Quiz",
          questions: [
            {
              id: "q1",
              question: "A floating exchange rate is determined by:",
              options: ["Government policy", "Market forces of supply and demand", "International agreements", "Central bank decisions only"],
              correctAnswer: 1,
              explanation: "Floating exchange rates are set by the foreign exchange market through supply and demand."
            },
            {
              id: "q2",
              question: "The current account includes:",
              options: ["Only trade in goods", "Trade in goods, services, income, and transfers", "Only capital flows", "Only government transactions"],
              correctAnswer: 1,
              explanation: "The current account covers all current economic transactions with the rest of the world."
            },
            {
              id: "q3",
              question: "Purchasing power parity suggests that:",
              options: ["Exchange rates should be fixed", "Identical goods should cost the same in different currencies", "Trade should be restricted", "Capital flows should be limited"],
              correctAnswer: 1,
              explanation: "PPP theory states that exchange rates should adjust so that identical goods cost the same across countries."
            }
          ]
        }
      },
      {
        id: "trade-4",
        title: "International Trade Theory",
        description: "Explore modern theories of international trade and factor endowments.",
        duration: 60,
        content: `# International Trade Theory

The Heckscher-Ohlin model explains trade patterns based on factor endowments. Countries export goods that intensively use their abundant factors and import goods that use their scarce factors. A labor-abundant country will export labor-intensive goods and import capital-intensive goods.

The Stolper-Samuelson theorem shows how trade affects factor prices. Trade benefits the abundant factor and hurts the scarce factor. In a labor-abundant country, wages rise and capital returns fall with trade liberalization.

New trade theory emphasizes economies of scale and imperfect competition. Intra-industry trade occurs when countries trade similar goods, driven by product differentiation and scale economies. This explains why similar countries like Germany and France trade automobiles.

The gravity model predicts trade flows based on country size and distance. Larger economies trade more, and trade decreases with distance due to transportation costs and cultural differences.

Trade theories have evolved from simple comparative advantage to complex models incorporating multiple factors. Understanding these theories helps explain real-world trade patterns and informs trade policy decisions.`,
        order: 4,
        quiz: {
          id: "trade-4-quiz",
          title: "International Trade Theory Quiz",
          questions: [
            {
              id: "q1",
              question: "According to Heckscher-Ohlin theory, countries export goods that use:",
              options: ["Their scarce factors intensively", "Their abundant factors intensively", "No factors at all", "Equal amounts of all factors"],
              correctAnswer: 1,
              explanation: "Countries export goods that intensively use their abundant factors of production."
            },
            {
              id: "q2",
              question: "Intra-industry trade occurs between:",
              options: ["Very different countries", "Similar countries trading differentiated products", "Countries with no trade agreements", "Countries with identical factor endowments"],
              correctAnswer: 1,
              explanation: "Intra-industry trade happens when similar countries trade differentiated products within the same industry."
            },
            {
              id: "q3",
              question: "The gravity model predicts that trade:",
              options: ["Increases with country size and decreases with distance", "Decreases with country size and increases with distance", "Is unaffected by size or distance", "Only depends on exchange rates"],
              correctAnswer: 0,
              explanation: "The gravity model shows that trade flows are larger between bigger economies and smaller when countries are farther apart."
            }
          ]
        }
      },
      {
        id: "trade-5",
        title: "Globalization and Trade Issues",
        description: "Examine contemporary issues in international trade and globalization.",
        duration: 65,
        content: `# Globalization and Trade Issues

Globalization has transformed international economic relationships through increased trade, capital flows, and technology transfer. While globalization has lifted millions out of poverty, it has also created challenges including income inequality, job displacement, and environmental concerns.

Offshoring and outsourcing have become major features of global production. Multinational corporations locate different stages of production in different countries to minimize costs. This has created global value chains that span multiple countries.

Trade and the environment interact in complex ways. Trade can spread environmental standards but also lead to pollution havens where dirty industries relocate to countries with lax regulations. The debate centers on whether trade should be conditioned on environmental standards.

Labor standards and trade involve concerns about sweatshops, child labor, and working conditions. Some argue that trade improves labor conditions by raising incomes, while others advocate for labor standards in trade agreements.

Intellectual property rights are increasingly important in international trade. The TRIPS agreement sets minimum standards for IP protection. Developing countries often face pressure to strengthen IP protection, which can affect access to technology and medicines.

The future of globalization faces challenges from protectionist movements, digital trade barriers, and geopolitical tensions. Understanding these issues is crucial for navigating the complex landscape of international economic relations.`,
        order: 5,
        quiz: {
          id: "trade-5-quiz",
          title: "Globalization and Trade Issues Quiz",
          questions: [
            {
              id: "q1",
              question: "Offshoring refers to:",
              options: ["Trading goods across borders", "Moving production stages to other countries", "Increasing domestic production", "Reducing international trade"],
              correctAnswer: 1,
              explanation: "Offshoring involves relocating parts of the production process to foreign countries."
            },
            {
              id: "q2",
              question: "A pollution haven occurs when:",
              options: ["Environmental standards are strengthened", "Dirty industries move to countries with lax regulations", "Trade is completely banned", "All countries have identical standards"],
              correctAnswer: 1,
              explanation: "Pollution havens happen when polluting industries relocate to countries with weaker environmental regulations."
            },
            {
              id: "q3",
              question: "TRIPS agreement deals with:",
              options: ["Tariff reductions", "Intellectual property rights", "Labor standards", "Environmental protection"],
              correctAnswer: 1,
              explanation: "TRIPS (Trade-Related Aspects of Intellectual Property Rights) sets international standards for IP protection."
            }
          ]
        }
      }
    ]
  },
  {
    title: "Development Economics",
    description: "Examine economic growth, poverty reduction, and development strategies in emerging markets.",
    icon: "Library",
    color: "bg-pink-50 text-pink-600",
    level: "Advanced",
    duration: "9 weeks",
    lessonCount: 22,
    enrolled: 678,
    category: "Specialized Fields",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "dev-1",
        title: "Economic Growth Theory",
        description: "Learn about the determinants of long-run economic growth.",
        duration: 60,
        content: `# Economic Growth Theory

Economic growth represents the sustained increase in a country's productive capacity over time. Understanding growth is crucial for development economics, as it determines living standards and poverty reduction potential.

Classical growth theories, from Adam Smith to Karl Marx, emphasized capital accumulation, technological progress, and division of labor. Modern growth theory, pioneered by Robert Solow, shows that technological progress is the primary driver of long-run growth, while capital and labor contribute to growth in the short run.

The Solow growth model demonstrates that economies converge to a steady-state growth path determined by savings rates, population growth, and technological progress. Higher savings rates lead to higher steady-state capital and output per worker, but only temporarily.

Endogenous growth theory, developed by Paul Romer and Robert Lucas, explains technological progress as an outcome of economic activity. Investments in human capital, research and development, and knowledge spillovers can generate sustained growth without diminishing returns.

Development policies focus on creating conditions for growth: stable macroeconomic environment, human capital investment, infrastructure development, and institutions that support innovation and investment. Understanding growth theory helps policymakers design effective development strategies.`,
        order: 1,
        quiz: {
          id: "dev-1-quiz",
          title: "Economic Growth Theory Quiz",
          questions: [
            {
              id: "q1",
              question: "According to the Solow model, long-run growth is driven by:",
              options: ["Capital accumulation", "Technological progress", "Population growth", "Savings rates"],
              correctAnswer: 1,
              explanation: "The Solow model shows that only technological progress can sustain long-run economic growth."
            },
            {
              id: "q2",
              question: "Endogenous growth theory suggests that:",
              options: ["Growth is determined by external factors", "Technological progress results from economic activity", "Capital has diminishing returns forever", "Population growth drives innovation"],
              correctAnswer: 1,
              explanation: "Endogenous growth models explain technological progress as an outcome of investments in R&D and human capital."
            },
            {
              id: "q3",
              question: "Higher savings rates in the Solow model lead to:",
              options: ["Permanent higher growth rates", "Temporarily higher growth, then convergence", "Lower steady-state output", "No effect on growth"],
              correctAnswer: 1,
              explanation: "Higher savings increase the steady-state capital stock, leading to temporarily higher growth before convergence."
            }
          ]
        }
      },
      {
        id: "dev-2",
        title: "Poverty and Inequality",
        description: "Analyze the causes and consequences of poverty and income inequality.",
        duration: 55,
        content: `# Poverty and Inequality

Poverty and inequality are central concerns in development economics. Poverty is multidimensional, encompassing not just income deprivation but also lack of education, health, and basic capabilities. Inequality refers to the unequal distribution of income and opportunity within and between countries.

Absolute poverty is measured against a fixed standard, such as the World Bank's $1.90 per day threshold. Relative poverty compares individuals to the average income in their society. Both concepts are important for understanding deprivation and designing effective anti-poverty programs.

Income inequality is typically measured using the Gini coefficient, which ranges from 0 (perfect equality) to 1 (perfect inequality). High inequality can reduce social cohesion, limit economic growth, and create political instability. However, some inequality may be necessary to incentivize innovation and investment.

Causes of poverty include lack of human capital, poor infrastructure, weak institutions, and vulnerability to shocks. Inequality arises from differences in education, inheritance, discrimination, and unequal access to opportunities. Breaking poverty traps requires addressing these underlying causes.

Effective poverty reduction combines economic growth with targeted interventions. Social safety nets, education and health investments, and inclusive institutions help ensure that growth benefits reach the poor. Understanding poverty dynamics is essential for designing sustainable development policies.`,
        order: 2,
        quiz: {
          id: "dev-2-quiz",
          title: "Poverty and Inequality Quiz",
          questions: [
            {
              id: "q1",
              question: "Multidimensional poverty includes:",
              options: ["Only income deprivation", "Income, education, and health", "Only consumption levels", "Only asset ownership"],
              correctAnswer: 1,
              explanation: "Multidimensional poverty considers income plus access to education, health, and other basic capabilities."
            },
            {
              id: "q2",
              question: "The Gini coefficient measures:",
              options: ["Absolute poverty levels", "Income inequality", "Economic growth rates", "Human development"],
              correctAnswer: 1,
              explanation: "The Gini coefficient quantifies the degree of income inequality within a population."
            },
            {
              id: "q3",
              question: "Poverty traps occur when:",
              options: ["People are temporarily poor", "Poor households cannot escape poverty due to self-reinforcing mechanisms", "Inequality is high", "Economic growth is slow"],
              correctAnswer: 1,
              explanation: "Poverty traps exist when initial poverty creates conditions that perpetuate poverty, like inability to invest in human capital."
            }
          ]
        }
      },
      {
        id: "dev-3",
        title: "Human Capital and Education",
        description: "Explore the role of education and skills in economic development.",
        duration: 65,
        content: `# Human Capital and Education

Human capital theory, developed by economists like Gary Becker and Theodore Schultz, views education and skills as investments that yield future returns. Education increases productivity, innovation, and adaptability, making it a key driver of economic development.

The rate of return to education measures the additional earnings from additional schooling. Returns vary by level of education, field of study, and country context. Higher returns justify investments in education systems.

Education contributes to development through multiple channels: increased productivity, better health outcomes, reduced fertility, enhanced democratic participation, and greater social cohesion. Educated populations are more likely to adopt new technologies and adapt to economic changes.

Challenges in developing countries include inadequate school infrastructure, teacher shortages, high dropout rates, and gender disparities. Quality of education matters as much as quantity; learning outcomes are often poor even when enrollment rates are high.

Effective education policies combine access expansion with quality improvement. Early childhood education, teacher training, curriculum reform, and community involvement are essential components. Investing in human capital creates a virtuous cycle of development and growth.`,
        order: 3,
        quiz: {
          id: "dev-3-quiz",
          title: "Human Capital and Education Quiz",
          questions: [
            {
              id: "q1",
              question: "Human capital theory views education as:",
              options: ["A consumption good", "An investment with future returns", "A government responsibility only", "Unrelated to economic productivity"],
              correctAnswer: 1,
              explanation: "Human capital theory treats education as an investment that increases future productivity and earnings."
            },
            {
              id: "q2",
              question: "Education contributes to development by:",
              options: ["Only increasing wages", "Increasing productivity, health, and social outcomes", "Reducing population growth only", "Creating more jobs directly"],
              correctAnswer: 1,
              explanation: "Education has broad development benefits including better health, lower fertility, and enhanced civic participation."
            },
            {
              id: "q3",
              question: "In developing countries, education challenges often include:",
              options: ["Too much access to schools", "Poor quality and gender disparities", "Overqualified teachers", "Excessive funding"],
              correctAnswer: 1,
              explanation: "Developing countries often face issues of educational quality, access barriers, and gender gaps in education."
            }
          ]
        }
      },
      {
        id: "dev-4",
        title: "Institutions and Development",
        description: "Understand how institutions shape economic development outcomes.",
        duration: 70,
        content: `# Institutions and Development

Institutions are the rules, norms, and organizations that structure economic, political, and social interactions. Good institutions provide security, enforce contracts, and create incentives for productive activities. Weak institutions hinder development by creating uncertainty and discouraging investment.

Property rights are fundamental to economic development. Secure property rights encourage investment and innovation by ensuring that individuals can capture the returns from their efforts. Weak property rights lead to underinvestment and resource misallocation.

The rule of law ensures that contracts are enforced and disputes resolved fairly. Corruption undermines development by distorting resource allocation and reducing trust in institutions. Transparent and accountable governance creates an environment conducive to economic growth.

Institutional quality varies widely across countries and helps explain differences in development outcomes. Countries with better institutions tend to have higher investment rates, more innovation, and stronger economic performance.

Institutional reform is challenging but essential for development. Building effective institutions requires political will, capacity building, and gradual change. International assistance can support institutional development, but ownership by local actors is crucial for sustainability.`,
        order: 4,
        quiz: {
          id: "dev-4-quiz",
          title: "Institutions and Development Quiz",
          questions: [
            {
              id: "q1",
              question: "Institutions in development economics refer to:",
              options: ["Physical infrastructure", "Rules, norms, and organizations structuring interactions", "Economic policies only", "Natural resources"],
              correctAnswer: 1,
              explanation: "Institutions are the formal and informal rules that govern economic, political, and social behavior."
            },
            {
              id: "q2",
              question: "Secure property rights encourage:",
              options: ["Corruption", "Investment and innovation", "Resource misallocation", "Short-term thinking"],
              correctAnswer: 1,
              explanation: "Property rights security ensures individuals can capture returns from their investments, encouraging productive activities."
            },
            {
              id: "q3",
              question: "Institutional reform requires:",
              options: ["Only external intervention", "Political will and local ownership", "Rapid, comprehensive changes", "Eliminating all existing institutions"],
              correctAnswer: 1,
              explanation: "Successful institutional reform needs local commitment and gradual, context-appropriate changes."
            }
          ]
        }
      },
      {
        id: "dev-5",
        title: "Globalization and Development",
        description: "Examine the relationship between globalization and economic development.",
        duration: 75,
        content: `# Globalization and Development

Globalization encompasses increased international trade, capital flows, technology transfer, and cultural exchange. It offers opportunities for development through access to larger markets, foreign investment, and technological knowledge, but also presents challenges including increased vulnerability to external shocks.

Trade liberalization can promote development by allowing countries to specialize according to comparative advantage and access imported inputs. However, developing countries often face barriers in global markets and may need temporary protection for infant industries.

Foreign direct investment (FDI) brings capital, technology, and management expertise. It can create jobs, transfer technology, and integrate developing countries into global value chains. However, FDI may crowd out domestic investment or create dependency on foreign firms.

International aid and development assistance aim to supplement domestic resources for development. While aid can fill financing gaps, its effectiveness depends on recipient country policies and institutional quality. The aid effectiveness literature emphasizes country ownership and coordination.

Globalization has lifted millions out of poverty but has also increased inequality within and between countries. Managing globalization requires policies that maximize benefits while minimizing risks, including social safety nets, education investments, and inclusive growth strategies.`,
        order: 5,
        quiz: {
          id: "dev-5-quiz",
          title: "Globalization and Development Quiz",
          questions: [
            {
              id: "q1",
              question: "Globalization can promote development through:",
              options: ["Reduced market access", "Larger markets and technology transfer", "Increased isolation", "Higher trade barriers"],
              correctAnswer: 1,
              explanation: "Globalization provides access to larger markets, foreign investment, and technological knowledge."
            },
            {
              id: "q2",
              question: "Foreign direct investment can contribute to development by:",
              options: ["Only extracting resources", "Bringing capital, technology, and jobs", "Increasing domestic investment costs", "Creating dependency only"],
              correctAnswer: 1,
              explanation: "FDI brings capital, technology transfer, and employment opportunities to developing countries."
            },
            {
              id: "q3",
              question: "Effective international aid requires:",
              options: ["Only financial transfers", "Country ownership and good policies", "Bypassing local institutions", "Short-term, project-based approaches"],
              correctAnswer: 1,
              explanation: "Aid effectiveness depends on recipient country ownership, good governance, and appropriate policies."
            }
          ]
        }
      }
    ]
  },
  {
    title: "Game Theory",
    description: "Analyze strategic decision-making, Nash equilibrium, and competitive behavior in economics.",
    icon: "Brain",
    color: "bg-indigo-50 text-indigo-600",
    level: "Advanced",
    duration: "7 weeks",
    lessonCount: 16,
    enrolled: 432,
    category: "Advanced Topics",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "game-1",
        title: "Introduction to Game Theory",
        description: "Learn the basics of strategic interaction and rational decision-making.",
        duration: 50,
        content: `# Introduction to Game Theory

Game theory studies strategic decision-making where the outcome for each participant depends on the actions of all involved. Unlike traditional decision theory, which focuses on individual choices under uncertainty, game theory examines situations where individuals' payoffs depend on others' choices.

A game consists of players, strategies, and payoffs. Players are the decision-makers, strategies are the possible actions, and payoffs are the outcomes. Games can be cooperative or non-cooperative, simultaneous or sequential, and one-shot or repeated.

The prisoner's dilemma illustrates key concepts in game theory. Two suspects are interrogated separately and must decide whether to confess. The dominant strategy leads to a suboptimal outcome, demonstrating how individual rationality can lead to collective irrationality.

Rationality in game theory assumes players choose strategies that maximize their payoffs given their beliefs about others' actions. Common knowledge of rationality means all players know that all players are rational, and all know that all know, and so on.

Game theory provides insights into economic behavior, political strategy, evolutionary biology, and social interactions. It helps explain phenomena like price wars, arms races, and cooperation in social dilemmas.`,
        order: 1,
        quiz: {
          id: "game-1-quiz",
          title: "Introduction to Game Theory Quiz",
          questions: [
            {
              id: "q1",
              question: "Game theory differs from decision theory by focusing on:",
              options: ["Individual choices only", "Strategic interactions between players", "Random outcomes", "Single-person decisions"],
              correctAnswer: 1,
              explanation: "Game theory examines situations where outcomes depend on the actions of multiple decision-makers."
            },
            {
              id: "q2",
              question: "In the prisoner's dilemma, the dominant strategy leads to:",
              options: ["The best individual outcome", "The best collective outcome", "A suboptimal outcome for both", "Cooperation between players"],
              correctAnswer: 2,
              explanation: "The dominant strategy in prisoner's dilemma leads to mutual defection, which is worse for both than mutual cooperation."
            },
            {
              id: "q3",
              question: "Common knowledge of rationality means:",
              options: ["All players are rational", "All players know others are rational, and all know that all know", "Players can read minds", "Rationality is observable"],
              correctAnswer: 1,
              explanation: "Common knowledge requires infinite levels of mutual knowledge about rationality."
            }
          ]
        }
      },
      {
        id: "game-2",
        title: "Nash Equilibrium",
        description: "Understand the concept of Nash equilibrium and its applications.",
        duration: 60,
        content: `# Nash Equilibrium

Nash equilibrium, named after John Nash, is a set of strategies where no player can benefit by changing their strategy while others keep theirs unchanged. It represents a stable outcome where all players are playing best responses to each other.

In Nash equilibrium, each player's strategy is optimal given the strategies of others. No player has an incentive to deviate unilaterally. While Nash equilibria always exist in finite games, they may not be unique or Pareto optimal.

The concept applies to various economic situations. In oligopoly markets, firms reach Nash equilibrium in pricing or output decisions. In auctions, bidders choose strategies that form Nash equilibria. In social situations, conventions and norms often represent Nash equilibria.

Criticisms of Nash equilibrium include its reliance on common knowledge and rationality assumptions. Players may not have complete information about others' payoffs or may not be perfectly rational. Behavioral game theory incorporates insights from psychology to address these limitations.

Nash equilibrium provides a foundation for understanding strategic behavior in economics, politics, and social interactions. It helps predict outcomes in situations ranging from business competition to international relations.`,
        order: 2,
        quiz: {
          id: "game-2-quiz",
          title: "Nash Equilibrium Quiz",
          questions: [
            {
              id: "q1",
              question: "Nash equilibrium occurs when:",
              options: ["All players maximize total payoffs", "No player can benefit by changing strategy unilaterally", "Players cooperate fully", "One player dominates others"],
              correctAnswer: 1,
              explanation: "Nash equilibrium is a stable state where no player wants to change their strategy given others' strategies."
            },
            {
              id: "q2",
              question: "In Nash equilibrium:",
              options: ["All players are happy with the outcome", "Each player's strategy is a best response to others", "Payoffs are maximized for society", "Players must communicate"],
              correctAnswer: 1,
              explanation: "Each player chooses the best strategy given the strategies chosen by others."
            },
            {
              id: "q3",
              question: "Nash equilibrium may not be unique because:",
              options: ["Games have no solutions", "Games can have multiple stable outcomes", "Players are irrational", "Information is perfect"],
              correctAnswer: 1,
              explanation: "Many games have multiple Nash equilibria, requiring additional assumptions to predict outcomes."
            }
          ]
        }
      },
      {
        id: "game-3",
        title: "Extensive Form Games",
        description: "Analyze sequential decision-making and subgame perfect equilibrium.",
        duration: 65,
        content: `# Extensive Form Games

Extensive form games model sequential decision-making using game trees. Unlike normal form games, extensive form captures the timing of moves, information available to players, and the sequence of decisions.

Game trees show nodes (decision points), branches (possible actions), and payoffs at terminal nodes. Players move sequentially, with perfect recall of previous moves. Information sets group nodes where a player cannot distinguish between different possible game states.

Subgame perfect equilibrium refines Nash equilibrium for extensive form games. It requires that players' strategies form a Nash equilibrium in every subgame. This eliminates incredible threats and non-credible commitments.

Backward induction solves finite extensive form games by working backwards from terminal nodes. At each decision node, players choose actions that maximize their payoffs given optimal play by future players.

Extensive form games model situations like bargaining, entry deterrence, and sequential auctions. They help analyze strategic behavior in dynamic settings where timing and information matter.`,
        order: 3,
        quiz: {
          id: "game-3-quiz",
          title: "Extensive Form Games Quiz",
          questions: [
            {
              id: "q1",
              question: "Extensive form games differ from normal form by:",
              options: ["Having no payoffs", "Modeling sequential moves and information", "Being simpler", "Having only one player"],
              correctAnswer: 1,
              explanation: "Extensive form represents the timing of moves, information structure, and sequence of decisions."
            },
            {
              id: "q2",
              question: "Subgame perfect equilibrium requires:",
              options: ["Nash equilibrium in the whole game only", "Nash equilibrium in every subgame", "Perfect information", "Simultaneous moves"],
              correctAnswer: 1,
              explanation: "Subgame perfection ensures strategies are optimal in every possible subgame of the original game."
            },
            {
              id: "q3",
              question: "Backward induction:",
              options: ["Starts from the beginning of the game", "Works backwards from terminal nodes", "Requires perfect information", "Eliminates all equilibria"],
              correctAnswer: 1,
              explanation: "Backward induction solves extensive games by determining optimal play at each decision node working backwards."
            }
          ]
        }
      },
      {
        id: "game-4",
        title: "Repeated Games and Cooperation",
        description: "Explore how repeated interactions can sustain cooperation.",
        duration: 70,
        content: `# Repeated Games and Cooperation

Repeated games allow players to build reputations and sustain cooperation that would be impossible in one-shot games. The folk theorem shows that in infinitely repeated games, any feasible payoff can be sustained as a Nash equilibrium through appropriate punishment strategies.

Tit-for-tat is a simple but effective strategy in repeated prisoner's dilemma. Players cooperate initially and then mimic their opponent's previous move. This strategy promotes cooperation while punishing defection.

The discount factor determines how much future payoffs matter relative to current ones. Higher discount factors (more patient players) make cooperation easier to sustain. Lower discount factors lead to more defection.

Finitely repeated games have different properties than infinitely repeated ones. In finite repetition, backward induction leads to defection in every period, as the last period has no future consequences.

Repeated games explain cooperation in business relationships, international agreements, and social norms. They show how reputation and the shadow of the future can overcome the incentives for short-term defection.`,
        order: 4,
        quiz: {
          id: "game-4-quiz",
          title: "Repeated Games and Cooperation Quiz",
          questions: [
            {
              id: "q1",
              question: "The folk theorem applies to:",
              options: ["One-shot games", "Infinitely repeated games", "Simultaneous games", "Zero-sum games"],
              correctAnswer: 1,
              explanation: "The folk theorem shows that many outcomes can be sustained as equilibria in infinitely repeated games."
            },
            {
              id: "q2",
              question: "Tit-for-tat strategy involves:",
              options: ["Always defecting", "Starting with cooperation and mimicking opponent", "Random choices", "Maximizing immediate payoffs"],
              correctAnswer: 1,
              explanation: "Tit-for-tat cooperates initially and then copies the opponent's previous move."
            },
            {
              id: "q3",
              question: "In finitely repeated games:",
              options: ["Cooperation is always sustained", "Backward induction leads to defection", "Players are more patient", "Punishment is impossible"],
              correctAnswer: 1,
              explanation: "Finite repetition allows backward induction to unravel cooperation, leading to defection in every period."
            }
          ]
        }
      },
      {
        id: "game-5",
        title: "Applications in Economics",
        description: "Apply game theory to economic problems and market behavior.",
        duration: 75,
        content: `# Applications in Economics

Game theory provides insights into oligopoly behavior, where firms interact strategically. The Cournot model shows firms choosing quantities simultaneously, leading to Nash equilibrium outcomes between perfect competition and monopoly.

Bertrand competition involves price-setting firms. Unlike Cournot, Bertrand competition with homogeneous goods leads to perfect competition outcomes, as firms undercut each other to capture the entire market.

Auction theory applies game theory to bidding behavior. Different auction formats (English, Dutch, first-price sealed-bid) have different Nash equilibria and revenue implications. The revenue equivalence theorem shows that under certain conditions, different auction formats yield the same expected revenue.

Bargaining theory models wage negotiations and trade agreements. The Nash bargaining solution maximizes the product of players' payoffs and treats players symmetrically. Rubinstein's alternating offers model shows how time preferences affect bargaining outcomes.

Game theory illuminates many economic phenomena, from patent races to bank runs. It provides tools for understanding strategic behavior in markets, negotiations, and regulatory settings.`,
        order: 5,
        quiz: {
          id: "game-5-quiz",
          title: "Applications in Economics Quiz",
          questions: [
            {
              id: "q1",
              question: "In Cournot competition, firms choose:",
              options: ["Prices simultaneously", "Quantities simultaneously", "Prices sequentially", "Quantities sequentially"],
              correctAnswer: 1,
              explanation: "Cournot model assumes firms choose quantities simultaneously, leading to strategic quantity-setting behavior."
            },
            {
              id: "q2",
              question: "Bertrand competition with homogeneous goods leads to:",
              options: ["Monopoly pricing", "Cournot outcomes", "Perfect competition", "Collusion"],
              correctAnswer: 2,
              explanation: "Bertrand competition drives prices down to marginal cost, resulting in perfect competition outcomes."
            },
            {
              id: "q3",
              question: "The revenue equivalence theorem states that:",
              options: ["All auctions yield the same revenue", "Different auction formats yield the same expected revenue under certain conditions", "Auctions always maximize revenue", "Sealed-bid auctions are best"],
              correctAnswer: 1,
              explanation: "Under risk neutrality and independent private values, different auction formats yield the same expected revenue."
            }
          ]
        }
      }
    ]
  },
  {
    title: "Environmental Economics",
    description: "Study the economic aspects of environmental issues and sustainable development policies.",
    icon: "Award",
    color: "bg-teal-50 text-teal-600",
    level: "Intermediate",
    duration: "8 weeks",
    lessonCount: 20,
    enrolled: 345,
    category: "Applied Economics",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "env-1",
        title: "Externalities and Market Failure",
        description: "Learn how environmental problems arise from market failures.",
        duration: 45,
        content: `# Externalities and Market Failure

Externalities occur when economic activities affect third parties not directly involved in the transaction. Negative externalities, like pollution, impose costs on others without compensation. Positive externalities, like research and development, provide benefits to others without payment.

Market failure happens when markets fail to allocate resources efficiently. In the case of negative externalities, markets produce too much of the externality-generating good because producers don't bear the full social cost. This leads to overproduction and excessive environmental damage.

The Coase theorem suggests that under certain conditions, private bargaining can internalize externalities if property rights are well-defined and transaction costs are low. However, in reality, transaction costs are often high, making government intervention necessary.

Environmental problems are classic examples of externalities. Industrial pollution affects public health and ecosystems, while deforestation contributes to climate change. Understanding externalities is crucial for designing effective environmental policies.

Market-based solutions like taxes and tradable permits can internalize externalities by making polluters pay for the environmental damage they cause. These approaches align private incentives with social costs.`,
        order: 1,
        quiz: {
          id: "env-1-quiz",
          title: "Externalities and Market Failure Quiz",
          questions: [
            {
              id: "q1",
              question: "Externalities occur when:",
              options: ["Markets work perfectly", "Economic activities affect third parties not involved in the transaction", "Governments regulate everything", "All costs are internalized"],
              correctAnswer: 1,
              explanation: "Externalities are costs or benefits that affect people not directly involved in the economic activity."
            },
            {
              id: "q2",
              question: "Negative externalities lead to:",
              options: ["Underproduction of the good", "Overproduction of the good", "Optimal production levels", "Zero social costs"],
              correctAnswer: 1,
              explanation: "Negative externalities cause markets to produce too much because producers don't pay for the social costs."
            },
            {
              id: "q3",
              question: "The Coase theorem suggests that:",
              options: ["Government intervention is always needed", "Private bargaining can solve externalities under certain conditions", "Externalities cannot be solved", "Property rights don't matter"],
              correctAnswer: 1,
              explanation: "Coase theorem shows that with well-defined property rights and low transaction costs, private parties can internalize externalities."
            }
          ]
        }
      },
      {
        id: "env-2",
        title: "Environmental Policy Tools",
        description: "Examine different approaches to environmental regulation.",
        duration: 50,
        content: `# Environmental Policy Tools

Governments use various policy instruments to address environmental problems. Command-and-control regulations set specific standards that firms must meet, such as emission limits or technology requirements. While effective for achieving specific targets, these approaches can be inflexible and costly.

Market-based instruments harness market forces to achieve environmental goals. Pollution taxes (Pigouvian taxes) charge firms for each unit of pollution, internalizing the externality. The optimal tax equals the marginal social cost of pollution.

Tradable pollution permits allocate a fixed amount of pollution rights that firms can trade. This creates a market for pollution, with the permit price reflecting the marginal cost of abatement. Cap-and-trade systems have successfully reduced emissions in programs like the EU ETS and US acid rain program.

Subsidies for environmental protection encourage pollution reduction through positive incentives. While less efficient than taxes or permits, subsidies can be politically easier to implement.

The choice of policy instrument depends on information availability, administrative costs, and political feasibility. Market-based approaches generally achieve environmental goals at lower cost than command-and-control regulations.`,
        order: 2,
        quiz: {
          id: "env-2-quiz",
          title: "Environmental Policy Tools Quiz",
          questions: [
            {
              id: "q1",
              question: "Command-and-control regulations:",
              options: ["Use market incentives", "Set specific standards firms must meet", "Allow unlimited pollution", "Tax pollution emissions"],
              correctAnswer: 1,
              explanation: "Command-and-control approaches set specific emission limits or technology requirements."
            },
            {
              id: "q2",
              question: "A Pigouvian tax is set equal to:",
              options: ["Zero", "The marginal private cost", "The marginal social cost", "The average cost"],
              correctAnswer: 2,
              explanation: "Pigouvian taxes should equal the marginal external cost to achieve the socially optimal level of pollution."
            },
            {
              id: "q3",
              question: "Tradable permits:",
              options: ["Eliminate all pollution", "Create a market for pollution rights", "Ban all economic activity", "Require government approval for each emission"],
              correctAnswer: 1,
              explanation: "Tradable permits allow firms to trade pollution rights, creating a market-determined price for emissions."
            }
          ]
        }
      },
      {
        id: "env-3",
        title: "Valuing the Environment",
        description: "Learn methods for assigning economic values to environmental goods.",
        duration: 55,
        content: `# Valuing the Environment

Environmental goods and services often lack market prices, making cost-benefit analysis challenging. Non-market valuation methods estimate the economic value of environmental amenities, biodiversity, and ecosystem services.

Contingent valuation surveys ask people how much they would pay for environmental improvements or accept in compensation for losses. While controversial due to potential biases, CV has been used in major environmental decisions.

Travel cost methods estimate recreation values by analyzing how much people spend to visit environmental sites. Hedonic pricing uses property values to estimate environmental amenities like clean air or scenic views.

Avoided cost approaches value environmental services by estimating the cost of replacing them. For example, wetlands' flood control value equals the cost of building artificial levees.

Choice experiments present respondents with different environmental scenarios, helping estimate values for multiple attributes simultaneously.

Accurate valuation is crucial for informed environmental decision-making, ensuring that environmental costs and benefits are properly considered in policy analysis.`,
        order: 3,
        quiz: {
          id: "env-3-quiz",
          title: "Valuing the Environment Quiz",
          questions: [
            {
              id: "q1",
              question: "Contingent valuation asks people:",
              options: ["How much they currently pay for environmental goods", "How much they would pay for environmental improvements", "To visit environmental sites", "About property prices"],
              correctAnswer: 1,
              explanation: "Contingent valuation surveys ask about willingness to pay for environmental changes."
            },
            {
              id: "q2",
              question: "The travel cost method estimates:",
              options: ["Property values", "Recreation values", "Avoided costs", "Production costs"],
              correctAnswer: 1,
              explanation: "Travel cost method uses visitation costs to estimate the value of recreational sites."
            },
            {
              id: "q3",
              question: "Hedonic pricing uses:",
              options: ["Survey responses", "Visitation data", "Property values to estimate environmental amenities", "Replacement costs"],
              correctAnswer: 2,
              explanation: "Hedonic pricing analyzes how environmental quality affects property prices."
            }
          ]
        }
      },
      {
        id: "env-4",
        title: "Climate Change Economics",
        description: "Analyze the economic dimensions of climate change and policy responses.",
        duration: 60,
        content: `# Climate Change Economics

Climate change represents the ultimate global externality, with greenhouse gas emissions affecting the entire planet. The social cost of carbon estimates the economic damage caused by an additional ton of CO2 emissions, including impacts on agriculture, health, and extreme weather.

Integrated assessment models combine climate science, economics, and impacts to evaluate climate policies. These models help determine optimal emission reduction pathways and the social cost of carbon.

The Stern Review emphasized that the costs of inaction outweigh the costs of action, recommending immediate and strong climate policies. In contrast, some economists argue for gradual approaches due to uncertainty and discount rates.

Carbon pricing through taxes or cap-and-trade systems can efficiently reduce emissions. International cooperation is essential due to the global nature of climate change. Agreements like the Paris Accord aim to limit warming to well below 2°C.

Adaptation measures complement mitigation efforts. Economic analysis shows that some adaptation is cost-effective, but mitigation remains crucial for avoiding catastrophic impacts.

Climate economics informs the design of effective climate policies that balance environmental benefits with economic costs.`,
        order: 4,
        quiz: {
          id: "env-4-quiz",
          title: "Climate Change Economics Quiz",
          questions: [
            {
              id: "q1",
              question: "The social cost of carbon measures:",
              options: ["The cost of carbon capture technology", "The economic damage from an additional ton of CO2", "The price of carbon permits", "Government climate spending"],
              correctAnswer: 1,
              explanation: "Social cost of carbon estimates the economic damages caused by CO2 emissions."
            },
            {
              id: "q2",
              question: "Integrated assessment models combine:",
              options: ["Only economic data", "Climate science, economics, and impacts", "Only climate science", "Only policy analysis"],
              correctAnswer: 1,
              explanation: "IAMs integrate climate science, economic models, and impact assessments."
            },
            {
              id: "q3",
              question: "Carbon pricing aims to:",
              options: ["Ban all emissions", "Make emitters pay for environmental costs", "Subsidize clean energy only", "Regulate technology directly"],
              correctAnswer: 1,
              explanation: "Carbon pricing internalizes the externality by charging for emissions."
            }
          ]
        }
      },
      {
        id: "env-5",
        title: "Sustainable Development",
        description: "Explore the economics of sustainable development and green growth.",
        duration: 65,
        content: `# Sustainable Development

Sustainable development meets present needs without compromising future generations' ability to meet theirs. This requires balancing economic growth, environmental protection, and social equity.

Weak sustainability allows substitution between different types of capital (natural, human, physical). Strong sustainability argues that some natural capital is irreplaceable and must be preserved absolutely.

Green growth strategies promote economic growth while reducing environmental impacts. This involves decoupling growth from resource use through technological innovation, circular economy approaches, and sustainable consumption patterns.

Natural capital accounting extends national accounts to include environmental assets and services. This provides a more comprehensive measure of economic performance and sustainability.

Environmental Kuznets curve hypothesis suggests that environmental degradation increases with income initially but decreases after reaching a certain income level. While evidence supports this for some pollutants, it doesn't hold for all environmental problems.

Sustainable development requires integrated policy approaches that consider economic, environmental, and social objectives simultaneously. Green finance, environmental taxation, and sustainable investment are key tools for achieving sustainable development goals.`,
        order: 5,
        quiz: {
          id: "env-5-quiz",
          title: "Sustainable Development Quiz",
          questions: [
            {
              id: "q1",
              question: "Sustainable development aims to:",
              options: ["Maximize current consumption", "Meet present needs without compromising future generations", "Prioritize economic growth only", "Eliminate all environmental regulations"],
              correctAnswer: 1,
              explanation: "Sustainable development balances current needs with future generations' ability to meet their own needs."
            },
            {
              id: "q2",
              question: "The environmental Kuznets curve suggests:",
              options: ["Environmental quality always improves with income", "Pollution increases then decreases with income for some pollutants", "Environmental quality worsens with income", "Income has no effect on environment"],
              correctAnswer: 1,
              explanation: "EKC hypothesis posits an inverted U-shaped relationship between income and some forms of pollution."
            },
            {
              id: "q3",
              question: "Green growth involves:",
              options: ["Stopping economic growth", "Decoupling growth from environmental impacts", "Ignoring environmental concerns", "Reducing GDP"],
              correctAnswer: 1,
              explanation: "Green growth promotes economic expansion while reducing environmental degradation through efficiency and innovation."
            }
          ]
        }
      }
    ]
  },
  {
    title: "Behavioral Economics",
    description: "Explore how psychological factors influence economic decision-making and market behavior.",
    icon: "BookOpen",
    color: "bg-yellow-50 text-yellow-600",
    level: "Intermediate",
    duration: "6 weeks",
    lessonCount: 18,
    enrolled: 567,
    category: "Specialized Fields",
    rating: 0,
    ratingCount: 0,
    lessons: [
      {
        id: "behav-1",
        title: "Bounded Rationality",
        description: "Understand how cognitive limitations affect decision-making.",
        duration: 45,
        content: `# Bounded Rationality

Traditional economic models assume perfect rationality, but behavioral economics recognizes that human cognitive abilities are limited. Bounded rationality, introduced by Herbert Simon, acknowledges that people make decisions with incomplete information, limited cognitive capacity, and finite time.

Satisficing, rather than maximizing, describes how people often choose satisfactory options instead of optimal ones. This occurs because searching for the best option is costly in terms of time and mental effort.

Cognitive limitations include working memory constraints, difficulty processing complex information, and reliance on heuristics. These limitations lead to systematic deviations from rational behavior.

Bounded rationality has important implications for economic policy. Markets may not clear efficiently, and consumers may not make optimal choices. Understanding these limitations helps design better institutions and policies that account for human behavior.

The concept challenges the assumption of perfect rationality while maintaining that people generally try to make reasonable decisions given their constraints.`,
        order: 1,
        quiz: {
          id: "behav-1-quiz",
          title: "Bounded Rationality Quiz",
          questions: [
            {
              id: "q1",
              question: "Bounded rationality recognizes that:",
              options: ["People are perfectly rational", "People have unlimited cognitive capacity", "People have limited cognitive abilities and information", "People never try to make good decisions"],
              correctAnswer: 2,
              explanation: "Bounded rationality acknowledges human cognitive limitations in decision-making."
            },
            {
              id: "q2",
              question: "Satisficing means:",
              options: ["Maximizing utility perfectly", "Choosing the best possible option", "Choosing a satisfactory rather than optimal solution", "Ignoring all alternatives"],
              correctAnswer: 2,
              explanation: "Satisficing involves selecting good enough options instead of spending resources to find the optimal choice."
            },
            {
              id: "q3",
              question: "Bounded rationality implies that:",
              options: ["Markets always work perfectly", "People make completely random decisions", "Economic models should account for cognitive limitations", "All decisions are irrational"],
              correctAnswer: 2,
              explanation: "Bounded rationality suggests that economic models and policies should consider human cognitive constraints."
            }
          ]
        }
      },
      {
        id: "behav-2",
        title: "Heuristics and Biases",
        description: "Explore common cognitive biases that influence economic choices.",
        duration: 50,
        content: `# Heuristics and Biases

Heuristics are mental shortcuts that simplify complex decision-making. While often useful, they can lead to systematic biases. Daniel Kahneman and Amos Tversky's prospect theory revolutionized understanding of decision-making under risk.

Availability heuristic leads people to overestimate probabilities of events that are easily recalled. This explains why people fear plane crashes more than car accidents, despite cars being more dangerous.

Anchoring occurs when people rely too heavily on initial information. First impressions or arbitrary numbers can unduly influence subsequent judgments and decisions.

Confirmation bias involves seeking information that confirms existing beliefs while ignoring contradictory evidence. This can lead to poor investment decisions and resistance to new information.

Loss aversion, a key element of prospect theory, means losses hurt more than equivalent gains please. People are risk-averse for gains but risk-seeking for losses.

Overconfidence leads people to overestimate their abilities and knowledge. This contributes to excessive trading in financial markets and unrealistic project planning.

Understanding heuristics and biases helps explain economic phenomena and design better decision-making environments.`,
        order: 2,
        quiz: {
          id: "behav-2-quiz",
          title: "Heuristics and Biases Quiz",
          questions: [
            {
              id: "q1",
              question: "The availability heuristic leads people to:",
              options: ["Ignore easily recalled events", "Overestimate probabilities of easily recalled events", "Focus only on statistical data", "Avoid all risk"],
              correctAnswer: 1,
              explanation: "Availability heuristic causes overestimation of probabilities for events that come easily to mind."
            },
            {
              id: "q2",
              question: "Loss aversion means that:",
              options: ["People prefer losses to gains", "Losses hurt more than equivalent gains", "People are risk-neutral", "Gains are more important than losses"],
              correctAnswer: 1,
              explanation: "Loss aversion describes the tendency for losses to have greater emotional impact than gains."
            },
            {
              id: "q3",
              question: "Confirmation bias involves:",
              options: ["Seeking information that contradicts beliefs", "Ignoring contradictory information", "Being completely objective", "Having no prior beliefs"],
              correctAnswer: 1,
              explanation: "Confirmation bias leads people to seek information that confirms their existing beliefs."
            }
          ]
        }
      },
      {
        id: "behav-3",
        title: "Prospect Theory",
        description: "Learn about decision-making under risk and uncertainty.",
        duration: 55,
        content: `# Prospect Theory

Prospect theory, developed by Kahneman and Tversky, describes how people make decisions involving risk. It challenges expected utility theory by showing that people evaluate outcomes relative to a reference point rather than absolute wealth.

Value function is S-shaped: concave for gains (risk-averse) and convex for losses (risk-seeking). The function is steeper for losses than gains, reflecting loss aversion.

Probability weighting distorts objective probabilities. People overweight small probabilities and underweight large probabilities. This explains the appeal of lotteries and insurance.

Framing effects show that identical situations yield different choices when presented differently. The Asian disease problem demonstrates how framing influences risk preferences.

Mental accounting involves treating money differently based on source or intended use. People maintain separate mental accounts for different types of income and expenditure.

Prospect theory explains many economic phenomena, including insurance purchasing, stock market behavior, and consumer choice. It provides a more accurate description of actual decision-making than traditional models.`,
        order: 3,
        quiz: {
          id: "behav-3-quiz",
          title: "Prospect Theory Quiz",
          questions: [
            {
              id: "q1",
              question: "Prospect theory shows that people evaluate outcomes:",
              options: ["In absolute terms", "Relative to a reference point", "Only in terms of probabilities", "Without considering risk"],
              correctAnswer: 1,
              explanation: "Prospect theory emphasizes that outcomes are evaluated relative to a reference point, not absolute levels."
            },
            {
              id: "q2",
              question: "In prospect theory, the value function is:",
              options: ["Linear", "S-shaped with steeper losses", "Always concave", "Always convex"],
              correctAnswer: 1,
              explanation: "The value function is concave for gains and convex for losses, with losses steeper than gains."
            },
            {
              id: "q3",
              question: "Framing effects demonstrate that:",
              options: ["People always make consistent choices", "Presentation of options doesn't matter", "Identical situations can yield different choices", "People ignore probabilities"],
              correctAnswer: 2,
              explanation: "Framing shows that how options are presented can influence decision-making."
            }
          ]
        }
      },
      {
        id: "behav-4",
        title: "Behavioral Public Policy",
        description: "Apply behavioral insights to policy design and implementation.",
        duration: 60,
        content: `# Behavioral Public Policy

Behavioral public policy applies insights from behavioral economics to improve government policies. Nudges are subtle changes in choice architecture that influence behavior without restricting options.

Default options powerfully influence choices. Automatic enrollment in savings plans increases participation rates. Organ donation rates vary dramatically based on whether opt-in or opt-out is the default.

Simplification reduces complexity to improve decision-making. Clear labeling, shorter forms, and user-friendly interfaces help people make better choices.

Social norms leverage peer behavior to influence actions. Messages about others' compliance with tax laws or energy conservation can change behavior.

Present bias leads to procrastination on beneficial actions. Commitment devices help people follow through on good intentions, like automatic savings increases or pre-committed exercise schedules.

Behavioral insights have been applied to retirement savings, health care, education, and environmental policy. While effective, these approaches raise ethical questions about manipulation versus helpful guidance.

The EAST framework (Easy, Attractive, Social, Timely) provides practical guidance for designing effective nudges and behavioral interventions.`,
        order: 4,
        quiz: {
          id: "behav-4-quiz",
          title: "Behavioral Public Policy Quiz",
          questions: [
            {
              id: "q1",
              question: "Nudges are:",
              options: ["Laws that restrict choices", "Subtle changes that influence behavior without restricting options", "Financial incentives", "Direct commands"],
              correctAnswer: 1,
              explanation: "Nudges alter the choice environment to influence decisions while preserving freedom of choice."
            },
            {
              id: "q2",
              question: "Default options work because:",
              options: ["People always change defaults", "People tend to stick with defaults", "Defaults have no effect", "People ignore defaults"],
              correctAnswer: 1,
              explanation: "Default options influence choices because people often accept the pre-selected option."
            },
            {
              id: "q3",
              question: "Present bias refers to:",
              options: ["Preference for future rewards", "Overvaluing immediate gratification", "Ignoring time completely", "Perfect patience"],
              correctAnswer: 1,
              explanation: "Present bias describes the tendency to overvalue immediate rewards relative to future ones."
            }
          ]
        }
      },
      {
        id: "behav-5",
        title: "Applications in Finance",
        description: "Explore behavioral insights in financial decision-making and markets.",
        duration: 65,
        content: `# Applications in Finance

Behavioral finance integrates psychology into financial theory, explaining why markets deviate from efficiency. Traditional finance assumes rational investors, but behavioral finance recognizes cognitive biases and emotional influences.

Herding behavior occurs when investors follow the crowd rather than their own analysis. This can lead to bubbles and crashes, as seen in the dot-com bubble and housing crisis.

Overconfidence leads investors to trade too frequently and underestimate risks. Men tend to be more overconfident than women, contributing to gender differences in investment behavior.

Disposition effect describes the tendency to sell winning investments too early and hold losing investments too long. Investors ride losses hoping for recovery while cashing in gains prematurely.

Mental accounting treats money differently based on source or purpose. People are more willing to gamble with "house money" (gains) than with their own money.

Anchoring in financial markets occurs when investors fixate on arbitrary price levels. Technical analysis often relies on anchoring to past prices or round numbers.

Understanding behavioral biases helps investors avoid common mistakes and improves financial market regulation and product design.`,
        order: 5,
        quiz: {
          id: "behav-5-quiz",
          title: "Applications in Finance Quiz",
          questions: [
            {
              id: "q1",
              question: "Herding behavior in financial markets can lead to:",
              options: ["Always correct decisions", "Bubbles and crashes", "Perfect market efficiency", "No trading"],
              correctAnswer: 1,
              explanation: "Herding can cause asset price bubbles when investors follow the crowd irrationally."
            },
            {
              id: "q2",
              question: "The disposition effect involves:",
              options: ["Selling losers and holding winners", "Selling winners too early and holding losers too long", "Never selling anything", "Selling everything immediately"],
              correctAnswer: 1,
              explanation: "Disposition effect describes the tendency to realize gains too quickly while holding losses too long."
            },
            {
              id: "q3",
              question: "Mental accounting means:",
              options: ["Treating all money the same", "Treating money differently based on source or purpose", "Ignoring where money comes from", "Having only one bank account"],
              correctAnswer: 1,
              explanation: "Mental accounting involves categorizing money differently, affecting spending and investment decisions."
            }
          ]
        }
      }
    ]
  }
];

export const seedCourses = async () => {
  try {
    const timestamp = Date.now();
    
    for (const courseData of coursesData) {
      const coursesRef = ref(database, 'courses');
      const newCourseRef = ref(database, `courses/${courseData.title.toLowerCase().replace(/\s+/g, '-')}`);
      
      await set(newCourseRef, {
        ...courseData,
        lessonCount: courseData.lessons.length, // Use actual lesson count
        createdAt: timestamp,
        updatedAt: timestamp
      });
      
      console.log(`Added course: ${courseData.title} with ${courseData.lessons.length} lessons`);
    }
    
    console.log('All courses seeded successfully!');
  } catch (error) {
    console.error('Error seeding courses:', error);
    throw error;
  }
};

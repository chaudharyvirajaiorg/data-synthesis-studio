import { DocSection } from "./DocSection";
import { DocTable } from "./DocTable";

export function DocContent() {
  return (
    <div className="divide-y divide-border">
      {/* Introduction */}
      <DocSection
        id="introduction"
        title="Integrated Analytics Engineering"
        subtitle="A Comprehensive Technical Framework for SQL, Python, and Power BI"
      >
        <p>
          The modern data landscape has undergone a seismic shift from centralized, monolithic reporting to a distributed, highly integrated analytics engineering paradigm. The professional data analyst must operate across a multi-layered stack, utilizing the declarative power of <strong>SQL</strong>, the procedural flexibility of <strong>Python</strong>, and the sophisticated semantic modeling capabilities of <strong>Power BI</strong>.
        </p>
        <div className="doc-highlight-soft rounded-lg border border-border p-4">
          <p className="font-medium doc-highlight">Core Philosophy: Upstream Optimization</p>
          <p className="mt-1 text-muted-foreground text-sm">
            Data should be cleaned, shaped, and aggregated at the highest possible point in the data pipeline—typically the SQL database—to ensure that downstream tools remain lean, responsive, and focused on dynamic business logic.
          </p>
        </div>
      </DocSection>

      {/* SQL Foundations */}
      <DocSection
        id="sql-foundations"
        title="Foundational Syntax & Data Control"
        subtitle="SQL remains the essential language for data engineering, serving as the primary interface for relational database management systems."
      >
        <p>
          The technical journey begins with Data Query Language (DQL) and Data Manipulation Language (DML). Professionals leverage foundational commands to minimize data transfer—choosing only necessary columns rather than using <code className="doc-code-block inline px-1.5 py-0.5 text-xs">SELECT *</code> reduces I/O pressure at the billion-row scale.
        </p>
        <DocTable
          headers={["Command Category", "Primary Keywords", "Analytical Implication"]}
          rows={[
            ["DQL (Data Query)", "SELECT, FROM, WHERE, ORDER BY", "Defines the scope and sequence of the analytical dataset."],
            ["DML (Manipulation)", "INSERT, UPDATE, DELETE, MERGE", "Manages record lifecycle; MERGE is critical for incremental ETL."],
            ["DDL (Definition)", "CREATE, ALTER, DROP, TRUNCATE", "Establishes the physical schema and storage parameters."],
            ["TCL (Transaction)", "COMMIT, ROLLBACK, SAVEPOINT", "Ensures atomicity in multi-step data transformations."],
          ]}
        />
      </DocSection>

      {/* SQL Joins */}
      <DocSection
        id="sql-joins"
        title="Advanced Joins & Relationship Logic"
        subtitle="SQL JOIN operations are the primary mechanism for reuniting normalized data for analysis."
      >
        <p>
          While <code className="doc-code-block inline px-1.5 py-0.5 text-xs">INNER JOIN</code> is the standard for matching records, professional analysts must be adept with <code className="doc-code-block inline px-1.5 py-0.5 text-xs">LEFT JOIN</code> for identifying missing entries and <code className="doc-code-block inline px-1.5 py-0.5 text-xs">CROSS JOIN</code> for generating Cartesian products.
        </p>
        <p>
          A sophisticated technique involves <strong>"Self Joins,"</strong> where a table is joined to itself to compare rows within the same dataset—such as identifying employees who earn more than their managers.
        </p>
        <div className="doc-highlight-soft rounded-lg border border-border p-4">
          <p className="font-medium doc-highlight">NULL Handling</p>
          <p className="mt-1 text-muted-foreground text-sm">
            Since NULL represents an absence of value rather than zero or a blank string, standard equality operators (<code>=</code>) will fail. Use <code>IS NULL</code> or <code>COALESCE</code> to provide default values.
          </p>
        </div>
      </DocSection>

      {/* CTEs */}
      <DocSection
        id="sql-ctes"
        title="Common Table Expressions (CTEs)"
        subtitle="CTEs provide a modular approach, breaking multi-thousand-line queries into logical, sequential steps."
      >
        <p>
          The most advanced form is the <strong>Recursive CTE</strong>, which allows a query to reference itself—mathematically necessary for traversing hierarchical data structures.
        </p>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">1</span>
            <div>
              <p className="font-medium text-foreground">Anchor Member</p>
              <p className="text-sm text-muted-foreground">The base query that initiates the recursion (e.g., finding the CEO).</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</span>
            <div>
              <p className="font-medium text-foreground">Recursive Member</p>
              <p className="text-sm text-muted-foreground">Joins the CTE back to the original table to find the next level.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</span>
            <div>
              <p className="font-medium text-foreground">Termination Condition</p>
              <p className="text-sm text-muted-foreground">A logic gate preventing infinite loops when no more children are found.</p>
            </div>
          </div>
        </div>
      </DocSection>

      {/* Window Functions */}
      <DocSection
        id="sql-windows"
        title="Window Functions: The Analytics Toolkit"
        subtitle="Calculations across a set of rows without collapsing them—preserving individual row identity alongside aggregate metrics."
      >
        <DocTable
          headers={["Function Class", "Specific Functions", "Technical Use Case"]}
          rows={[
            ["Ranking", "RANK(), DENSE_RANK(), ROW_NUMBER()", "Handling ties in performance leaderboards."],
            ["Value", "LAG(), LEAD(), FIRST_VALUE()", "Period-over-period growth and delta trends."],
            ["Aggregation", "SUM(), AVG(), COUNT()", "Running totals and moving averages."],
            ["Distribution", "NTILE(), PERCENT_RANK(), CUME_DIST()", "Segmenting data into quartiles or percentiles."],
          ]}
        />
        <div className="doc-highlight-soft rounded-lg border border-border p-4">
          <p className="font-medium doc-highlight">RANK() vs DENSE_RANK()</p>
          <p className="mt-1 text-muted-foreground text-sm">
            If two items tie for 1st, <code>RANK()</code> assigns both as '1' and next as '3'. <code>DENSE_RANK()</code> assigns next as '2'. Use <code>ROW_NUMBER()</code> for deduplication.
          </p>
        </div>
      </DocSection>

      {/* SQL Performance */}
      <DocSection
        id="sql-performance"
        title="SQL Performance Optimization"
        subtitle="Moving from writing 'correct' queries to writing 'efficient' ones by understanding the execution plan."
      >
        <p>
          Using <code className="doc-code-block inline px-1.5 py-0.5 text-xs">EXPLAIN ANALYZE</code> identifies expensive Sequential Scans or Nested Loops replaceable with Index Scans or Hash Joins.
        </p>
        <div className="doc-highlight-soft rounded-lg border border-border p-4">
          <p className="font-medium doc-highlight">SARGable Patterns</p>
          <p className="mt-1 text-muted-foreground text-sm">
            Avoid functions on indexed columns: use <code>WHERE DateColumn &gt;= '2024-01-01'</code> instead of <code>WHERE YEAR(DateColumn) = 2024</code>.
          </p>
        </div>
      </DocSection>

      {/* NumPy */}
      <DocSection
        id="python-numpy"
        title="NumPy & Vectorization"
        subtitle="NumPy's ndarray is significantly faster than Python lists—storing elements in contiguous memory blocks."
      >
        <p>
          <strong>Vectorization</strong> performs mathematical operations on entire datasets simultaneously without explicit loops. Professional analysts use NumPy for correlation matrices, standard deviations, and linear algebra operations.
        </p>
        <p>
          Optimization involves selecting the smallest possible data type (e.g., <code className="doc-code-block inline px-1.5 py-0.5 text-xs">int32</code> instead of <code className="doc-code-block inline px-1.5 py-0.5 text-xs">int64</code>) to reduce memory footprints during multi-million-row processing.
        </p>
      </DocSection>

      {/* Pandas */}
      <DocSection
        id="python-pandas"
        title="Pandas: The Data Manipulation Standard"
        subtitle="Pandas provides the DataFrame—a versatile structure for tabular data manipulation integrating seamlessly with SQL and Power BI."
      >
        <DocTable
          headers={["Operation", "Method / Syntax", "Analytical Relevance"]}
          rows={[
            ["Ingestion", "pd.read_csv(), pd.read_sql()", "Connecting to disparate sources for centralized ETL."],
            ["Selection", "df.loc, df.iloc, df[df['col'] > x]", "Boolean indexing for precise data subsets."],
            ["Cleaning", "df.fillna(), df.dropna(), df.drop_duplicates()", "Handling malformed records and missing data."],
            ["Aggregation", "df.groupby(), df.pivot_table()", "Advanced summarization with multiple aggregates."],
            ["Engineering", "df.assign(), df.apply(lambda x:...)", "Applying custom business logic programmatically."],
          ]}
        />
        <p>
          The <code className="doc-code-block inline px-1.5 py-0.5 text-xs">groupby()</code> method enables a <strong>"Split-Apply-Combine"</strong> workflow where data is split by category, a function is applied to each group, and results are combined into a new DataFrame.
        </p>
      </DocSection>

      {/* Python x Power BI */}
      <DocSection
        id="python-powerbi"
        title="Python × Power BI Integration"
        subtitle="Data is serialized to CSV by Power BI, processed by Python, and serialized back—making Python best suited for tasks Power Query cannot perform natively."
      >
        <div className="space-y-3">
          {[
            ["Natural Language Processing", "Extracting sentiment scores from customer feedback using NLTK or SpaCy."],
            ["Predictive Modeling", "Logistic regression, random forests, or time-series forecasting with Prophet."],
            ["Custom Visualizations", "Heatmaps, 3D scatter plots, or violin plots using Matplotlib and Seaborn."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-lg border border-border p-3">
              <p className="font-medium text-foreground text-sm">{title}</p>
              <p className="mt-1 text-muted-foreground text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </DocSection>

      {/* Query Folding */}
      <DocSection
        id="pq-folding"
        title="Power Query M & Query Folding"
        subtitle="M transformation steps are translated into a single SQL statement and pushed back to the source database."
      >
        <DocTable
          headers={["M Transformation", "SQL Translation", "Optimization Goal"]}
          rows={[
            ["Table.SelectRows", "WHERE", "Filter rows at the source to minimize data transfer."],
            ["Table.SelectColumns", "SELECT", "Remove unused columns to reduce model size."],
            ["Table.Group", "GROUP BY", "Pre-aggregate data for report responsiveness."],
            ["Table.Join", "JOIN", "Combine tables at the server level."],
          ]}
        />
      </DocSection>

      {/* DAX Engine */}
      <DocSection
        id="dax-engine"
        title="DAX: The Intelligent Engine"
        subtitle="Professional DAX development requires deep understanding of Context—the rules governing formula evaluation."
      >
        <div className="space-y-3">
          {[
            ["Row Context", "Row-by-row iteration in calculated columns or iterator functions like SUMX."],
            ["Filter Context", "The subset of data determined by visuals, slicers, and cross-filtering."],
            ["Context Transition", "CALCULATE() transforms row context into filter context—a frequent performance pitfall."],
          ].map(([title, desc]) => (
            <div key={title} className="doc-highlight-soft rounded-lg border border-border p-3">
              <p className="font-medium doc-highlight text-sm">{title}</p>
              <p className="mt-1 text-muted-foreground text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </DocSection>

      {/* DAX Patterns */}
      <DocSection
        id="dax-patterns"
        title="Advanced DAX Patterns"
        subtitle="Enterprise reports require sophisticated calculations beyond simple totals."
      >
        <DocTable
          headers={["Pattern", "Core DAX Logic", "Business Value"]}
          rows={[
            ["Time Intelligence", "CALCULATE([M], SAMEPERIODLASTYEAR('Date'))", "Benchmarking against historical trends."],
            ["Dynamic Segmentation", "SWITCH(TRUE(), [Amt]<1000, \"Low\", ...)", "Categorizing by dynamic thresholds."],
            ["Semi-Additive", "CLOSINGBALANCEMONTH(SUM(...), 'Date')", "Account balances without overstating totals."],
            ["Running Totals", "CALCULATE([M], FILTER(ALL('Date'), ...))", "Cumulative growth visualization."],
          ]}
        />
        <div className="doc-highlight-soft rounded-lg border border-border p-4">
          <p className="font-medium doc-highlight">Pro Tips</p>
          <p className="mt-1 text-muted-foreground text-sm">
            Use <code>VAR</code> to store intermediate results—prevents redundant calculations. Prefer <code>DIVIDE()</code> over <code>/</code> for inherent division-by-zero handling.
          </p>
        </div>
      </DocSection>

      {/* Logic Allocation */}
      <DocSection
        id="logic-allocation"
        title="Logic Layer Allocation"
        subtitle="Deciding where a transformation should live to maximize performance and maintainability."
      >
        <div className="space-y-3">
          {[
            ["Database Layer (SQL)", "Best for joins, heavy cleaning, deduplication, and pre-aggregation. Most performant for millions of rows."],
            ["ETL Layer (Power Query)", "Ideal for report-specific shaping—pivoting, splitting columns, creating lookup tables."],
            ["Modeling Layer (DAX)", "Reserved for dynamic measures reacting to user slicers. Most flexible but most CPU-intensive."],
          ].map(([title, desc], i) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
              <div>
                <p className="font-medium text-foreground text-sm">{title}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      {/* Star Schema */}
      <DocSection
        id="star-schema"
        title="Star Schema & Performance Tuning"
        subtitle="The physical structure of the data model is the single biggest predictor of report performance."
      >
        <DocTable
          headers={["Technique", "Action", "Benefit"]}
          rows={[
            ["Reduce Cardinality", "Split datetime into Date and Time", "Improves VertiPaq compression ratios."],
            ["Incremental Refresh", "Only load new/changed data from SQL", "Reduces network I/O and refresh duration."],
            ["Disable Auto-Date", "Turn off Auto Date/Time in settings", "Prevents hidden table creation."],
            ["Calculation Groups", "Create reusable logic in Tabular Editor", "Reduces measure count and complexity."],
          ]}
        />
      </DocSection>

      {/* Formulas */}
      <DocSection
        id="formulas"
        title="Key Mathematical Formulas"
        subtitle="Standard metrics implemented with precision."
      >
        <div className="space-y-4">
          {[
            {
              name: "Year-over-Year Growth",
              formula: "(Current Period Sales − Prior Period Sales) / Prior Period Sales",
            },
            {
              name: "Profit Margin %",
              formula: "((Total Revenue − Total Cost) / Total Revenue) × 100",
            },
            {
              name: "Customer Lifetime Value",
              formula: "Σ (Net Cash Flow_t / (1 + Discount Rate)^t)  for t = 1 to n",
            },
          ].map((f) => (
            <div key={f.name} className="doc-code-block">
              <p className="text-xs text-muted-foreground mb-1">{f.name}</p>
              <p className="doc-highlight font-medium text-sm font-mono">{f.formula}</p>
            </div>
          ))}
        </div>
      </DocSection>

      {/* RLS */}
      <DocSection
        id="rls"
        title="Row-Level Security (RLS)"
        subtitle="Restricting data access based on user identity—a salesperson sees only their accounts while managers see the entire region."
      >
        <p>
          Implemented by creating <strong>Roles</strong> in Power BI and using DAX filter expressions to validate the user's principal name (email) against a security table.
        </p>
      </DocSection>

      {/* Career */}
      <DocSection
        id="career"
        title="Career Path & Interview Readiness"
        subtitle="Professional maturity through holistic understanding of the data lifecycle."
      >
        <p>
          Senior candidates are expected to walk through their <strong>"ETL Architecture"</strong> and justify design choices—such as why a transformation was done in a SQL view rather than a Power Query step.
        </p>
        <p>
          <strong>Data Storytelling</strong> is equally vital: provide context, explain the "why" behind outliers, and offer actionable recommendations based on evidence.
        </p>
      </DocSection>

      {/* Future */}
      <DocSection
        id="future"
        title="Future Considerations"
        subtitle="Key questions to establish tailored requirements for your analytics environment."
      >
        <div className="space-y-3">
          {[
            ["Scale & Latency", "Dataset size (millions vs. billions) and refresh frequency determine DirectQuery vs. Import mode."],
            ["Source Diversity", "Relational DBs, unstructured data, cloud APIs, or legacy Excel impact ETL complexity."],
            ["User Maturity", "Static KPIs vs. exploratory Self-Service BI dictates DAX depth and What-If parameters."],
            ["Compliance", "GDPR, HIPAA requirements may necessitate advanced RLS and data classification labels."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-lg border border-border p-3">
              <p className="font-medium text-foreground text-sm">{title}</p>
              <p className="mt-1 text-muted-foreground text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </DocSection>
    </div>
  );
}

---
marp: true
theme: default
paginate: true
---

<style>
section {
  --marp-auto-scaling-code: false;
  color: #0f172a;
  font-size: 26px;
  padding: 48px 64px;
}

h1 {
  color: #0f172a;
  font-size: 58px;
}

h2 {
  color: #0f172a;
  font-size: 37px;
  margin-bottom: 18px;
}

h3 {
  color: #0f766e;
  font-size: 24px;
  margin: 0 0 8px;
}

code {
  font-size: 21px;
}

pre code {
  font-size: 20px;
  line-height: 1.3;
}

table {
  font-size: 20px;
  width: 100%;
}

th {
  background: #e2e8f0;
}

td, th {
  padding: 9px 13px;
}

section.lead {
  background: linear-gradient(135deg, #f8fafc 0%, #ecfeff 100%);
}

section.lead h1 {
  max-width: 1050px;
}

section.lead h2 {
  color: #0f766e;
  font-size: 29px;
  font-weight: 500;
  max-width: 980px;
}

.callout {
  background: #ecfeff;
  border-left: 6px solid #14b8a6;
  font-size: 22px;
  margin-top: 18px;
  padding: 12px 18px;
}

.cols {
  display: grid;
  gap: 32px;
  grid-template-columns: 1fr 1fr;
}

.cols3 {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr 1fr 1.4fr;
}

.cols ul,
.cols3 ul {
  margin: 0;
  padding-left: 22px;
}

section.compact {
  font-size: 22px;
  padding: 36px 56px;
}

section.compact h2 {
  font-size: 34px;
  margin: 0 0 14px;
}

section.compact table {
  font-size: 18px;
}

section.compact td,
section.compact th {
  padding: 7px 11px;
}

section.compact li {
  margin: 6px 0;
}

section.compact .callout {
  font-size: 20px;
  margin-top: 12px;
  padding: 8px 16px;
}

li {
  opacity: 1 !important;
  visibility: visible !important;
}

.fn {
  bottom: 12px;
  color: #475569;
  font-size: 13px;
  left: 64px;
  line-height: 1.25;
  position: absolute;
  right: 120px;
}

section.lead .fn {
  display: none;
}

section.dense {
  font-size: 20px;
  padding: 32px 52px 44px;
}

section.dense h2 {
  font-size: 32px;
  margin: 0 0 12px;
}

section.dense table {
  font-size: 17px;
}

section.dense td,
section.dense th {
  padding: 5px 10px;
}

section.dense li {
  margin: 4px 0;
}

section.dense .callout {
  font-size: 18px;
  margin-top: 10px;
  padding: 7px 14px;
}

section.refs {
  font-size: 17px;
  padding: 30px 52px 44px;
}

section.refs h2 {
  font-size: 30px;
  margin: 0 0 10px;
}

section.refs ul {
  columns: 2;
  column-gap: 28px;
  list-style: none;
  margin: 0;
  padding: 0;
}

section.refs li {
  break-inside: avoid;
  margin: 0 0 6px;
}

</style>

<!-- _class: lead -->

# Neo4j vs. Amazon Neptune

## Platform, algorithms, and a fraud detection walkthrough

<!--
This deck compares Neo4j with Amazon Neptune. Part 1 compares the platforms.
Part 2 compares the graph algorithm libraries. Part 3 walks one fraud
detection pipeline through both.

Every claim comes from a public page. The References slides at the end list
each link with the date it was checked. Dollar figures are estimates from
list prices.

Sources were checked between 2026-12-08 and 2026-12-11.
-->

---

## Agenda

1. **Part 1, platform comparison:** Ecosystem and AI integration, product map, data model, architecture, transactions, pricing, security, tooling, maturity, and openCypher compatibility.
2. **Part 2, graph analytics deep dive:** Algorithms, node embeddings, vector search, and predictive ML.
3. **Part 3, fraud detection walkthrough:** One graph, five pipeline steps, two platforms.
4. **Close:** Tradeoffs and what each product brings.
5. **References:** Every link, plus the background for each calculation.

<div class="callout"><strong>How to read the numbers:</strong> Dollar figures are estimates from public list prices. They are not quotes. Footnotes at the bottom of each slide point to the References.</div>

<!--
Ecosystem and AI integration comes first. openCypher compatibility is the
last topic before the summary.
-->

---

<!-- _class: dense -->

## Ecosystem and AI Integration: GraphRAG and Agents

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **GraphRAG** | `neo4j-graphrag` is the official first-party Python package | The Neptune FAQ lists "fully managed GraphRAG with Amazon Bedrock Knowledge Bases" |
| **Agents and MCP** | The Neo4j MCP server is an official project with four tools: `get-schema`, `read-cypher`, `write-cypher`, and `list-gds-procedures` | Not covered by the pages reviewed for this deck |
| **Frameworks** | LangChain and LlamaIndex integrations are documented under Neo4j Labs | Not covered by the pages reviewed for this deck |
| **AWS integration** | Aura Professional is listed in AWS Marketplace. A Neo4j Labs guide deploys the Neo4j MCP server to Amazon Bedrock AgentCore | Neptune is an AWS service, so Bedrock Knowledge Bases connects to it directly |

<div class="fn">Sources: R75, R76, R77, R78, R79, R80, R16.</div>

<!--
The Neo4j MCP server repository is titled "Neo4j official MCP Server". Its
docs list four tools and name the APOC plugin as a prerequisite.

The AgentCore guide is a Neo4j Labs page. It uses an older image tag than the
current repository releases, so check it before use.

The Bedrock integration press release is dated November 2023. It is not
current product documentation.

Gaps: this deck did not review AWS pages for an MCP server, the AWS GraphRAG
Toolkit, or Lambda integrations. Those are not claims that the features are
missing.
-->

---

<!-- _class: dense -->

## Ecosystem and AI Integration: Vector Search and ML

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Vector index** | Native vector indexes on node and relationship properties, built on Apache Lucene | Neptune Analytics has one vector index per graph |
| **Dimensions** | 1 to 4,096 | 1 to 65,535, fixed at creation |
| **Similarity** | Cosine or euclidean | `.vectors.topK.byNode`, `.vectors.topK.byEmbedding`, and distance procedures |
| **Query** | The Cypher `SEARCH` clause from 2026.01 | openCypher `CALL` procedures with the `.vectors.*` prefix |
| **Maturity** | Vector indexes are generally available since 5.13 | Part of the Neptune Analytics user guide |
| **Embeddings** | GDS computes FastRP, HashGNN, Node2Vec, and GraphSAGE | Imported from Amazon Bedrock, GraphStorm, or other sources |
| **ML training** | GDS pipelines in the GDS memory space | Neptune ML and GraphStorm train and serve on SageMaker AI |
| **Data movement** | Aura Graph Analytics loads by remote projection and writes back by remote write-back | Neptune Analytics exports and imports through Amazon S3 |

<div class="callout"><strong>FAQ caveat:</strong> The AWS FAQ says 65,000 vector dimensions. The user guide says 65,535, and this deck uses the user guide.</div>

<div class="fn">Sources: R73, R74, R81, R24, R35, R25, R27, R16.</div>

<!--
Neo4j vector index queries are approximate nearest neighbor searches. The
older procedures db.index.vector.queryNodes and queryRelationships are
deprecated as of Neo4j 2026.04.

Later Neo4j releases added multi-label indexes with filter properties in
2026.01 and High Fidelity Quantized search in 2026.07.

The Neptune FAQ differs from the user guides in three places. It says 12
Neptune Analytics algorithms, 65,000 vector dimensions, and TinkerPop 3.6.x.
The user guides say 25 or more, 65,535, and 3.8.x.

GDS node embeddings page: "These vectors, also called embeddings, can be
used for machine learning and vector search."
-->

---

<!-- _class: dense -->

## Product Map

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Operational database** | Neo4j Database is a native graph database with ACID transactions and clustering. AuraDB tiers are Free, Professional, Business Critical, and Virtual Dedicated Cloud | Neptune Database is the OLTP engine with one writer and up to 15 read replicas |
| **Graph analytics** | GDS is a plugin installed into the database. Aura Graph Analytics runs GDS in ephemeral sessions on separate compute | Neptune Analytics is a separate in-memory engine from 16 to 24,576 m-NCU |
| **Where data comes from** | Aura Graph Analytics loads from AuraDB, self-managed Neo4j, or Pandas DataFrames by remote projection | Neptune Analytics loads from Amazon S3 or from a Neptune Database cluster or snapshot |
| **Managed GDS** | AuraDS is the managed GDS Enterprise Edition | Graph Sessions are a Neptune Analytics graph type, generally available on 2026-11-27 |

<div class="callout"><strong>Import limit:</strong> Neptune Analytics imports from Neptune Database 1.3.0 or later, and only property graph data.</div>

<div class="fn">Sources: R53, R54, R56, R58, R59, R2, R3, R52.</div>

<!--
Neo4j has three ways to run GDS. The plugin runs inside the database and
shares its resources. AuraDS is the managed Enterprise Edition of that plugin.
Aura Graph Analytics runs sessions on isolated compute, with no memory or
compute shared with the data store.

The Aura Graph Analytics docs say that "The graph projection and result
write-back can impact the source database."

Neptune Analytics is a separate engine from Neptune Database. A graph loads
from S3 or from a Neptune Database cluster or snapshot.
-->

---

<!-- _class: dense -->

## Data Model and Query Languages

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Data model** | Property graph, with key-value properties on nodes and relationships | Property graph and RDF. One cluster can store both |
| **Query languages** | Cypher, created by Neo4j in 2011. The current manual covers Cypher 25, and Cypher 5 is frozen | Gremlin on TinkerPop 3.8.x, openCypher, and SPARQL 1.1 |
| **openCypher** | Other databases use the same language through the openCypher project | openCypher version Neptune-9.0.20190305-1.1, as of engine 1.5.0.0 |
| **GQL** | Partial conformance. Cypher supports most mandatory GQL features and a few are not yet implemented | The Neptune Database and Neptune Analytics user guides do not mention GQL |
| **Storage** | Native graph storage | Quad store with SPOG, POGS, and GPSO indexes, plus PZSOG, enabled by default since 1.4.7.0 |
| **Drivers** | Official drivers for Python, Go, Java, JDBC, JavaScript, and .NET | Gremlin, SPARQL, and openCypher clients |

<div class="fn">Sources: R53, R62, R63, R64, R65, R66, R4, R5, R16, R45.</div>

<!--
Neo4j GQL page: "Cypher supports the majority of mandatory GQL features."
The page was last updated on 1 June 2026.

The statement about GQL on the Neptune side is scoped to the two user guides.
A search of both full-text PDFs found no hits for "GQL" or "ISO/IEC 39075".

The cited storage indexing page does not mention PZSOG, so the PZSOG claim
cites the index rebuild page.
-->

---

## Where Each Product Runs

<div class="cols">
<div>

### Neo4j GDS

![w:540](./images/gds-vs-neptune-analytics/gds-runs-in-neo4j.svg)

</div>
<div>

### Neptune Analytics

![w:540](./images/gds-vs-neptune-analytics/neptune-analytics-loads-a-copy.svg)

</div>
</div>

- **GDS:** GDS runs next to the data and writes results back.
- **Neptune Analytics:** Neptune Analytics loads a copy into its own engine.
- **Aura Graph Analytics:** Sessions run on separate compute and load a copy.

<!--
GDS projects the graph into memory and runs algorithms in the same Neo4j
deployment. Results write back to the database the application already uses.
That describes the plugin deployments. Aura Graph Analytics runs sessions on
isolated compute and loads a copy by remote projection. The docs note that
projection and write-back can impact the source database.

Neptune Analytics is a separate engine from Neptune Database. Data loads from
S3 or from a Neptune Database snapshot. The analytics graph is a copy, so the
results live there unless you move them back.
-->

<div class="fn">Sources: R56, R57, R58, R60, R61, R2.</div>

---

<!-- _class: dense -->

## Architecture and Scale

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Write path** | Writes need a simple majority of a database's primaries. Clusters allow up to 11 primaries | One writer that scales vertically |
| **Read scaling** | Up to 20 secondaries in Enterprise Edition. Aura allows up to 15 on Business Critical and Virtual Dedicated Cloud | Up to 15 read replicas |
| **Graphs per deployment** | Each database has its own topology within a cluster | One graph per cluster |
| **Storage** | Aura storage reaches 5,120 GB on Business Critical. Property sharding is an Infinigraph feature that is not available on Aura | Up to 128 TiB per cluster |
| **Compute range** | Aura memory reaches 2,048 GB on AWS for Business Critical | Serverless runs 1.0 to 128 NCU. Analytics runs 16 to 24,576 m-NCU |
| **Failover** | Primaries elect a leader. Aura Business Critical carries a 99.95% uptime SLA | Failover typically completes in under 30 seconds |
| **Global** | Secondaries stay within the primary's Aura region | Global Database adds up to 5 other Regions |

<div class="fn">Sources: R67, R68, R55, R69, R70, R1, R11, R12, R13, R14.</div>

<!--
Infinigraph property sharding is marked "Introduced in 2025.12" and "Not
available on Aura". It needs an Infinigraph subscription. Only property data
is sharded, and nodes and relationships stay in one graph shard. A Neo4j blog
post dated 2026-01-27 says the Infinigraph Edition is generally available.

Neptune Database runs two query threads per vCPU and queues the rest, with a
queue limit of 8,192. Serverless on Graviton4 went generally available on
2026-11-20 and applies to newly created instances.

The AWS migration page says global databases reach "up to 5 other regions".
Another AWS page lists 18 Regions for Global Database, so check the Region
list before quoting a number.

Neo4j docs disagree on the Aura memory ceiling. The quotas page says 2,048 GB
on AWS, and a 2024 FAQ says 512 GB. This deck uses the quotas page.
-->

---

<!-- _class: dense -->

## Transactions and Consistency

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **ACID** | "Neo4j is fully ACID compliant." | Neptune Database and Neptune Analytics are ACID compliant |
| **Isolation** | Read-committed is the default. Explicit locks simulate higher isolation | The AWS pages reviewed give no isolation-level statement |
| **Reads on the writer** | Writes are acknowledged by enough primaries before commit | Immediate consistency on the primary writer |
| **Reads on replicas** | Secondaries are asynchronous and can lag. Bookmarks give causal consistency and read-your-own-writes | Eventual consistency on read replicas, with lag of tens of milliseconds |
| **Analytics engine** | Same transaction model in the database | Neptune Analytics offers strong consistency |
| **Write scope** | A transaction can write to only one database | One graph per cluster |

<div class="callout"><strong>At read-committed:</strong> Neo4j docs list lost updates, non-repeatable reads, and missing or double reads on index scans as possible anomalies.</div>

<div class="fn">Sources: R71, R72, R67, R68, R16.</div>

<!--
Neo4j detects deadlocks, and the failing transaction returns
Neo.TransientError.Transaction.DeadlockDetected.

Neptune replica lag and the 30 second failover come from the Neptune FAQ.
The FAQ gives no isolation-level statement, so this slide says that instead
of guessing.
-->

---

<!-- _class: dense -->

## Deployment and Pricing Model

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Managed rates** | AuraDB Professional starts at $0.09 per GB-hour, with a 1 GB minimum. Business Critical starts at $0.20 per GB-hour, with a 2 GB minimum | Neptune Standard bills $0.20 per 1M I/O requests. I/O-Optimized has no I/O charge |
| **What "GB" means** | GB-hours of instance RAM. Each instance gets free storage of twice its RAM | Serverless bills per NCU-hour. Analytics bills per m-NCU-hour |
| **Included** | Storage, I/O, backup, and data transfer | I/O-Optimized storage is $0.225 per GB-month against $0.10 for Standard |
| **Floor, estimate** | Professional minimum of 1 GB is $65.70 per month | Serverless floor of 1.0 NCU is $117.38 per month. Analytics minimum of 16 m-NCU is $0.48 per hour |
| **Analytics** | Aura Graph Analytics is $0.40 per GB-hour of session RAM, with a 10 minute minimum | Graph Sessions cost $0.062 per s-NCU-hour. Paused Analytics graphs bill at 10% |
| **Self-managed** | Community is GPLv3. Enterprise is sold through Contact Sales | Not covered by the pages reviewed for this deck |
| **Discounts** | AWS Marketplace billing is listed for Aura tiers | Savings Plans cut costs by "up to 30%" per the Neptune FAQ |

<div class="callout"><strong>Estimate, not a quote:</strong> Estimate from list prices in us-east-1 at 730 hours per month. This is not a quote. Aura rates and Neptune instance rates use different memory sizes, so this slide does not set one against the other.</div>

<div class="fn">Sources: R20, R91, R92, R93, R15, R16, R17, R18. Estimates: C1, C2, C3, C4, C5, C6.</div>

<!--
Neo4j pricing page: "Starting at $0.09/GB/hour* (minimum 1GB instance)" and
"Starting at $0.20/GB/hour* (minimum 2GB instance)". Virtual Dedicated Cloud
shows "Contact Us". The billing page says compute is "measured in GB-hours,
based on RAM capacity".

Neo4j pages disagree on AWS Marketplace. The Aura docs say the marketplace
subscription "only provides access to AuraDB Professional". The pricing page
lists marketplace billing for all paid tiers.

AWS says I/O-Optimized can save "up to 40%" once I/O exceeds 25% of spend.
That is an AWS claim. This deck derives a break-even near 26% for one
example. See C5.

Savings Plans: the Savings Plans page says "up to 35%" program-wide, and the
Neptune FAQ says "up to 30%". The rate depends on the product, the term, and
the payment option.
-->

---

<!-- _class: dense -->

## Security and Compliance

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Access control** | Role-based access control with GRANT and DENY at graph, label, relationship type, and property level. It applies to Enterprise Edition, Business Critical, and VDC | IAM authorizes data-access actions. AWS says more fine-grained control can be implemented at the application layer |
| **Tags** | Not covered by the pages reviewed for this deck | Tag-based access control launched on 2026-07-27. It needs engine 1.2.0.0 or later and IAM authentication |
| **Encryption** | Aura encrypts data at rest and always requires encrypted connections | Encryption at rest uses AWS KMS. An unencrypted cluster cannot be encrypted in place |
| **Customer keys** | Documented for VDC and AuraDS Enterprise. The key is chosen at instance creation | KMS keys, as above |
| **Private network** | AWS PrivateLink endpoints are documented for Business Critical on AWS | Database instances run in a VPC. Analytics uses an interface endpoint, and requests are SigV4-signed |
| **SSO and audit** | OIDC single sign-on. Aura security logs forward to Amazon CloudWatch | Not covered by the pages reviewed for this deck |
| **Certifications** | ISO/IEC 27001:2022, SOC 2 Type 2, SOC 3, HIPAA, CSA STAR Level 1 | Not covered by the pages reviewed for this deck |
| **Uptime** | 99.95% uptime SLA on Business Critical | SLA credit thresholds of 99.99% for Multi-AZ and 99.5% for a single instance |

<div class="callout"><strong>Neo4j page conflict:</strong> The Aura docs describe PrivateLink for Business Critical. The pricing page says it is not included.</div>

<div class="fn">Sources: R94, R95, R96, R97, R98, R99, R100, R101, R10, R16, R21, R22, R23, R51.</div>

<!--
Neo4j's Trust Center lists the certifications. The reports behind them need
an access request.

On the Neptune side, the access-control wording is AWS's: IAM condition keys
apply to data-access actions, and additional fine-grained control "can be
implemented at the application layer". The deck does not summarize this as a
gap.

Neptune is on the initial service list of the AWS European Sovereign Cloud.

The Neptune SLA figures are the service credit thresholds. They are not
uptime guarantees.

-->

---

<!-- _class: dense -->

## Tooling

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Query and visualize** | Neo4j Browser executes Cypher and visualizes results. Aura offers the same job as the Query tool | Graph Explorer, an open source Apache-2.0 visualization tool |
| **Graph exploration** | Bloom is a graph exploration application with Perspectives. | Graph Explorer deploys with Neptune notebooks |
| **Workbench** | Workspace combines data modeling, import, query, and explore. It is available in AuraDB Free and Professional | Not covered by the pages reviewed for this deck |
| **Import** | Data Importer reads CSV, and Aura Import adds sources such as PostgreSQL, Snowflake, Amazon S3, and Amazon Redshift | `neptune.read()` reads CSV or Parquet from Amazon S3 since 1.4.7.0 |
| **Command line** | Cypher Shell runs queries and administrative tasks over Bolt | Not covered by the pages reviewed for this deck |
| **Local development** | Neo4j Desktop for work on one machine | Not covered by the pages reviewed for this deck |

<div class="fn">Sources: R82, R83, R84, R85, R86, R87, R88, R28, R50, R9.</div>

<!--
Neo4j Workspace page: "Workspace is currently available in AuraDB Free and
AuraDB Professional." It does not replace Browser, Bloom, or Data Importer.

The Neptune Analytics Graph Explorer page says the tool visualizes "Amazon
Neptune or other graph databases with Apache TinkerPop Gremlin or SPARQL 1.1
endpoints". It does not state Neptune Analytics support outright, so confirm
that before quoting.

-->

---

<!-- _class: dense -->

## Maturity and Release Cadence

| | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Versioning** | Calendar versioning since January 2025, in the form `YYYY.MM.PATCH` | Engine versions such as 1.5.0.1 |
| **Current release** | Server 2026.11.0 on 2026-12-10. GDS 2026.11.0 on 2026-12-11 | Engine 1.5.0.1 on 2026-11-12 |
| **Support window** | LTS releases carry a three-year support window. Aura runs only the latest version | Engines 1.1.1.0 and 1.2.x end 2026-12-04. Engines 1.3.x and 1.4.0.0 to 1.4.6.1 end 2027-03-06. Engines 1.4.6.2 to 1.4.7.1 end 2027-06-03. Engine 1.4.8.0 ends 2027-10-27 |
| **Recent fixes** | 4.4 LTS support ended on 2025-11-30 | 1.4.6.1 removed a network check added in 1.4.6.0. 1.4.8.0 reduced Gremlin out-of-memory conditions at low NCU. 1.4.8.1 and 1.5.0.0 fixed a query-cancellation issue that reduced the query-memory budget |
| **Migration** | Cypher and Bolt are native | AWS says "Neptune is not a drop-in replacement for Neo4j" |

<div class="callout"><strong>Two Neo4j pages disagree on 5.26 LTS:</strong> The upgrade guide says Neo4j 5 is supported until November 2028. A Neo4j blog post says 5.26 LTS is supported until June 2028.</div>

<div class="fn">Sources: R102, R103, R104, R105, R106, R29, R30, R46, R48, R49, R26.</div>

<!--
Neptune engines 1.4.8.1 and 1.5.0.0 have no end-of-life date listed yet.
Engine 1.5.0.0 release notes also say that Serverless may not scale down.

Release 1.4.6.3 fixed an engine crash on CALL and a MERGE null-property bug.

Neo4j releases are roughly monthly. The GDS compatibility page says "In
general, the latest version of GDS supports the latest version of Neo4j and
vice versa."

AWS pages disagree with each other on three Neptune Analytics facts. This
deck uses the user guides.

Every Neptune item on this slide is a fact from an AWS page. The slide adds
no commentary.
-->

---

<!-- _class: dense -->

## openCypher Compatibility

| **Feature** | **What the AWS pages say about Neptune** |
|---|---|
| `shortestPath()` and `allShortestPaths()` | Not supported |
| APOC procedures and user-defined procedures | Not supported |
| Constraints | ID uniqueness is the only constraint |
| `CALL` subqueries | The compliance page says `CALL` is unsupported. Other AWS pages and the 1.4.6.0 and 1.4.6.3 release notes describe `CALL` subquery support |
| `LOAD CSV` | Absent. `CALL neptune.read()` reads CSV or Parquet from Amazon S3 since 1.4.7.0 |
| Protocol | AWS says clients should use `bolt://` rather than `bolt+routing://` or `neo4j://` |
| Spring Data Neo4j | "Not currently compatible" |
| `POINT` | The compatibility page says Neptune "doesn't provide native support for geospatial features". The 1.4.7.0 release notes describe `POINT` |

<div class="callout"><strong>Where AWS pages conflict:</strong> The slide cites both pages for <code>CALL</code> subqueries and <code>POINT</code>. Test your own queries against the engine version you plan to run.</div>

<div class="fn">Sources: R6, R7, R8, R9, R10, R47.</div>

<!--
Neptune openCypher is a different implementation from Neo4j Cypher. The
table lists the features that most often block a migration, as stated on AWS
pages.

The compliance page is silent on POINT. The conflict is between the
compatibility page and the 1.4.7.0 release notes.

Neo4j docs describe Cypher 25 as the current language version.
-->

---

<!-- _class: dense -->

## Part 1 Summary

| **Topic** | **Neo4j** | **Amazon Neptune** |
|---|---|---|
| **Ecosystem and AI** | First-party GraphRAG package, MCP server, and vector indexes | Bedrock Knowledge Bases GraphRAG and a vector index in Neptune Analytics |
| **Product map** | Database, Aura, and GDS in three delivery forms | Neptune Database and a separate Neptune Analytics engine |
| **Data model** | Property graph with Cypher | Property graph and RDF with Gremlin, openCypher, and SPARQL |
| **Architecture** | Clusters with primaries and up to 20 secondaries | One writer and up to 15 read replicas |
| **Transactions** | ACID with causal consistency | ACID with immediate consistency on the writer |
| **Pricing** | Per GB-hour of RAM, with storage and I/O included | Per instance or NCU hour, with I/O billed or bundled |
| **Security** | RBAC down to property level | IAM, tags, and application-layer control |
| **Tooling** | Browser, Bloom, Workspace, and Data Importer | Graph Explorer |
| **Maturity** | Calendar versioning, roughly monthly | Engine releases with published end-of-life dates |
| **openCypher** | Cypher 25 is native | A documented subset, with some conflicting AWS pages |

<div class="fn">Sources: the footnotes on each topic slide. Estimates: see the References.</div>

<!--
This table restates the facts from the slides above. It adds no new claims.
-->

---

<!-- _class: lead -->

# Part 2: Graph Analytics Deep Dive

## Algorithms, node embeddings, vector search, and predictive ML

<!--
Part 1 compared the platforms. Part 2 compares the algorithm libraries
category by category. Part 3 walks one fraud detection pipeline through both.
-->

---

## Graph Analytics at a Glance

| | **Neo4j GDS** | **Neptune Analytics** |
|---|---|---|
| **Algorithms** | 46 production-quality entries, plus similarity, Beta, and Alpha entries | Over 25 algorithms and variants |
| **Node embeddings** | FastRP is production-quality. HashGNN, Node2Vec, and GraphSAGE are Beta | Not covered by the pages reviewed for this deck |
| **Predictive ML** | Classification, regression, link prediction | Neptune ML on Neptune Database. No Neptune Analytics support documented |
| **Vector search** | Native vector indexes in Neo4j | HNSW index with `.vectors.*` |
| **Custom algorithms** | Pregel API in Java | Not covered by the pages reviewed for this deck |

<!--
GDS 2026.11 category pages label 46 entries production-quality: 11
centrality, 17 community detection, 17 path finding, and FastRP. The
similarity and DAG pages carry no tier label. GraphSAGE, Node2Vec, and HashGNN
are Beta. The six topological link prediction algorithms are Alpha.

AWS describes Neptune Analytics as "over 25 optimized graph algorithms and
variants" in five categories, plus three utility procedures.

Predictive ML on the AWS side needs Neptune ML on Neptune Database, or
GraphStorm. Both run on Amazon SageMaker AI.

The Pregel API needs a deployed plugin, so it applies to self-managed Neo4j.
-->

<div class="fn">Sources: R31, R34. Estimate: C7.</div>

---

## Execution Modes: Five in GDS, Two in Neptune Analytics

<div class="cols">
<div>

### Neo4j GDS

- **`stream`:** Return results to the caller.
- **`stats`:** Return summary statistics only.
- **`mutate`:** Add results to the in-memory graph.
- **`write`:** Write results to the database.
- **`estimate`:** Plan memory before a run.

</div>
<div>

### Neptune Analytics

- **Default call:** Return results to the caller.
- **`.mutate`:** Write a vertex property.
- **Coverage:** Centrality and community algorithms have `.mutate`.

</div>
</div>

<!--
Most GDS algorithms offer the same set of modes. A few offer fewer. Bridges
and Topological Sort are stream only, and DFS and Approximate Maximum k-cut
offer stream and mutate. Mutate is useful for
chaining: run WCC, keep its result in the projection, then feed it to the
next algorithm without touching the database.

Neptune Analytics returns results or writes a vertex property through the
.mutate variant.
-->

<div class="fn">Sources: R31, R34.</div>

---

<!-- _class: compact -->

## Algorithm Coverage by Category

| **Category** | **Shared** | **GDS only** | **Neptune Analytics only** |
|---|---|---|---|
| Centrality | 4 | 5 | 0 |
| Community detection and clustering | 5 | 13 | 0 |
| Similarity | 4 | 3 algorithms, 8 functions | 0 |
| Path finding and traversal | 3 | 15 | 2 |
| Graph structure | 2 | 2 | 0 |
| Node embeddings | 0 | 4 | 0 |

<div class="callout"><strong>Overlap:</strong> Every Neptune Analytics algorithm has a GDS equivalent, except two path procedures.</div>

<!--
"Shared" means the two products ship an equivalent algorithm. The next
slides list every algorithm in each category.

The two Neptune Analytics only procedures are top-K hop-limited shortest
paths and EgoNet. Both are short Cypher patterns in Neo4j.

Vector search is not in this table. Both products have it, and it gets its
own slide.
-->

<div class="fn">Sources: R31, R34, R36, R37, R38, R41, R42, R43. Estimate: C7.</div>

---

## Centrality: Four Shared, Five GDS Only

<div class="cols">
<div>

### Shared

- Degree
- PageRank
- Closeness
- Eigenvector

</div>
<div>

### GDS only

- ArticleRank
- **Betweenness**
- Harmonic
- HITS
- CELF influence maximization

</div>
</div>

<div class="callout"><strong>Fraud angle:</strong> Betweenness finds the accounts that money passes through.</div>

<!--
All four shared algorithms have a .mutate variant in Neptune Analytics.

The Neptune Analytics centrality page says "five centrality algorithms" but
lists four.

-->

<div class="fn">Sources: R31, R36.</div>

---

<!-- _class: compact -->

## Community Detection: Five Shared, Thirteen GDS Only

<div class="cols">
<div>

### Shared

- Weakly Connected Components
- Strongly Connected Components
- Label Propagation
- Louvain
- Leiden

</div>
<div>

### GDS only

- **Partitioning:** SLLPA, Modularity Optimization, K-Means, HDBSCAN, K1 Coloring, Approximate Maximum k-cut
- **Density:** K-Core, Triangle Count, Triangle Listing, Local Clustering Coefficient, Clique Counting
- **Quality metrics:** Modularity, Conductance

</div>
</div>

<!--
The shared five are the workhorses: WCC, SCC, Label Propagation, Louvain,
and Leiden. Neptune Analytics has a .mutate variant for each.

The GDS only list is grouped by job. The density group matters for fraud:
collusion rings close triangles at higher rates than normal customers, and
K-Core isolates the densest core of a ring.

SLLPA is Speaker-Listener Label Propagation, which allows overlapping
communities.

The GDS category page lists 17 community entries. This slide counts 18
because Triangle Listing is a separate procedure on the Triangle Count page.
-->

<div class="fn">Sources: R31, R37.</div>

---

## Similarity: Pairs in Neptune Analytics, All Nodes in GDS

- **Shared:** Common Neighbors, Total Neighbors, Jaccard, Overlap
- **Neptune Analytics:** Each call compares two given vertices.
- **GDS:** Node Similarity and KNN compare all nodes.
- **Write-back:** GDS writes the top matches as relationships.
- **GDS only:** GDS adds KNN, filtered variants, and 8 functions.

<!--
The difference is scope. Neptune Analytics answers "how similar are these
two vertices." GDS Node Similarity and KNN answer "what is each node most
similar to," across the whole graph, and can write the result back as
relationships.

GDS only algorithms: Filtered Node Similarity, KNN, and Filtered KNN.

GDS only functions: Cosine, Euclidean, Euclidean distance, and Pearson
similarity, plus Adamic Adar, Preferential Attachment, Resource Allocation,
and Same Community for link prediction.
-->

<div class="fn">Sources: R31, R38. Estimate: C7.</div>

---

<!-- _class: compact -->

## Path Finding: Three Shared, Two Neptune Only, Fifteen GDS Only

<div class="cols3">
<div>

### Shared

- Breadth-First Search
- Bellman-Ford
- Delta-Stepping

</div>
<div>

### Neptune only

- Top-K hop-limited shortest paths
- EgoNet

</div>
<div>

### GDS only

- **Traversal:** DFS, Random Walk
- **Shortest paths:** Dijkstra, A*, Yen's, All Pairs
- **Trees:** Spanning, k-Spanning, two Steiner trees
- **Flow:** Max Flow, Min Cost Max Flow
- **DAG:** Topological Sort, Longest Path

</div>
</div>

<div class="callout"><strong>In Neo4j:</strong> EgoNet and multi-hop neighborhoods are ordinary Cypher patterns.</div>

<!--
Neptune Analytics exposes BFS, Bellman-Ford, and Delta-Stepping with
.parents and .path variants. Its two extra procedures are .topksssp and
.egonet, with .egonet.edgeList.

GDS has two Dijkstra procedures, single source and source to target. Its
Steiner trees are Minimum Directed Steiner Tree and Prize-Collecting Steiner
Tree. The spanning tree entry is Minimum Weight Spanning Tree.
-->

<div class="fn">Sources: R31, R41, R42, R43.</div>

---

## Graph Structure and Utility Procedures

| **Capability** | **Neo4j GDS** | **Neptune Analytics** |
|---|---|---|
| Articulation Points | `gds.articulationPoints` | None |
| Bridges | `gds.bridges` | None |
| Degree distribution | `gds.degree.stats` | `.degreeDistribution` |
| Graph summary and schema | Graph catalog procedures | `graph.pg_info`, `neptune.graph.pg_schema()` |

<!--
Articulation points and bridges find the single nodes or relationships whose
removal splits the graph. They are GDS only. GDS lists both under Centrality.
This deck groups them with the structure procedures.

The utility procedures line up. Both products report degree statistics and a
summary of the graph and its schema.
-->

<div class="fn">Sources: R31, R34, R40.</div>

---

## Node Embeddings: GDS Computes Them, Neptune Analytics Imports Them

- **GDS:** GDS computes FastRP, HashGNN, Node2Vec, and GraphSAGE.
- **Maturity:** FastRP is production-quality. GraphSAGE, Node2Vec, and HashGNN are Beta.
- **Neptune Analytics:** The pages reviewed describe vector storage and search, and no embedding algorithms.
- **Vector sources:** The vectors come from Bedrock, GraphStorm, or elsewhere.

<div class="callout">AWS: vector search works on "embeddings imported from LLMs hosted in Amazon Bedrock, Graph Neural Networks (GNNs) in GraphStorm, or other sources."</div>

<!--
An embedding is a fixed-length vector that captures a node's position and
neighborhood in the graph. GDS computes those vectors in place. On AWS, a
separate system computes them and Neptune Analytics imports the result.
-->

<div class="fn">Sources: R31, R35.</div>

---

## Vector Search: Both Products Have It

| | **Neo4j** | **Neptune Analytics** |
|---|---|---|
| **Index** | Native vector indexes in the database | One HNSW index per graph |
| **Query** | Cypher vector index queries | `.vectors.topK.byNode`, `.vectors.topK.byEmbedding` |
| **Distance** | GDS similarity functions | `.vectors.distance.byNode`, `.vectors.distance.byEmbedding` |
| **All-node similarity** | GDS KNN over embedding properties | `.vectors.topK.byNode`, one node per call |

<!--
Neptune Analytics also has .vectors.get, .vectors.upsert, and
.vectors.remove.

These names are deprecated: .vectors.distance, .vectors.distanceByEmbedding,
.vectors.topKByEmbedding, and .vectors.topKByNode.
-->

<div class="fn">Sources: R24, R35, R39.</div>

---

<!-- _class: compact -->

## Predictive ML: GDS Pipelines vs. Neptune ML

| **Capability** | **Neo4j GDS** | **Neptune ML** |
|---|---|---|
| Node classification | Pipeline, Beta | Neptune Database. No Neptune Analytics support documented |
| Node regression | Pipeline, Alpha | Neptune Database. No Neptune Analytics support documented |
| Link prediction | Pipeline, Beta | Neptune Database. No Neptune Analytics support documented |
| Edge classification and regression | None | Neptune Database. No Neptune Analytics support documented |
| Models | Logistic regression, random forest, MLP, linear regression | R-GCN, TransE, DistMult, RotatE, custom |
| Training | GDS memory space | SageMaker AI with Deep Graph Library |

<div class="callout"><strong>Neptune Analytics:</strong> The pages reviewed describe Neptune ML for Neptune Database only.</div>

<!--
GDS classification uses logistic regression and random forest, which are
Beta, or a multilayer perceptron, which is Alpha. Regression uses random
forest or linear regression, both Alpha. All of them train on graph features
and embeddings.

Neptune ML covers more task types than GDS, including edge tasks. It trains
graph neural networks such as R-GCN, and TransE, DistMult, and RotatE for
link prediction.
-->

<div class="fn">Sources: R25, R32, R33.</div>

---

## What It Takes to Read a Prediction

| | **Neo4j GDS** | **Neptune ML** |
|---|---|---|
| **Before first prediction** | Train a pipeline in GDS | Export, process, train, deploy an endpoint |
| **Read predictions** | Cypher, model catalog, or properties | Neptune ML documents Gremlin and SPARQL inference queries |
| **openCypher** | Cypher throughout | The pages reviewed document no openCypher inference |
| **Extra billing** | None beyond Neo4j | SageMaker AI training, transform, endpoint |

<!--
Neptune ML needs a data export, a SageMaker AI training job, and an
inference endpoint before a query can use a prediction. Real-time inductive
inference is Gremlin only. SPARQL inference does not support subject
classification or regression.

On GDS, the trained model sits in the model catalog. Predictions stream back
through Cypher or write back as properties.
-->

<div class="fn">Sources: R25, R32, R44.</div>

---

<!-- _class: lead -->

# Worked Example: Fraud Detection with Graph ML

## One fraud graph, five pipeline steps, two platforms

---

## Fraud Is a Relationship Problem

- A synthetic identity **looks clean alone**
- It shares a phone with **eleven other applicants**
- It uses a device seen on **three charged-off accounts**
- Its money **cycles back** to the sender within an hour
- **Rules** catch known patterns. **Graph ML** learns the shape.

<!--
Each signal on this slide is invisible in a single row. Rules catch
the patterns analysts already know. Graph ML learns the shape of known fraud
and scores accounts that match that shape.
-->

<div class="fn">Illustrative scenario. No measured results.</div>

---

## The Example Fraud Graph

```text
(:Customer)-[:HAS_ACCOUNT]->(:Account)
(:Account)-[:SENT]->(:Transaction)-[:TO]->(:Account)

(:Customer)-[:USES]->(:Device)
(:Customer)-[:HAS_PHONE]->(:Phone)
(:Customer)-[:HAS_ADDRESS]->(:Address)
```

- **Money flow:** Accounts send transactions to other accounts.
- **Shared identifiers:** Customers link through devices, phones, and addresses.
- **Labels:** A few customers carry a `fraud` label from chargebacks or SARs.

<!--
Every step that follows uses this one graph. The fraud labels come from
chargebacks or filed suspicious activity reports. Only a small set of
customers carry one, which is the normal case in fraud.
-->

<div class="fn">Illustrative scenario. No measured results.</div>

---

## The Five-Step Graph ML Pipeline

1. **Turn structure into features** with graph algorithms
2. **Create node embeddings** that capture structural roles
3. **Classify nodes** to score every unlabeled customer
4. **Predict links** for hidden identities and next transfers
5. **Close the loop** with analyst-confirmed labels

<!--
Each step feeds the next. Algorithm scores and embeddings become model
features. The model writes scores. Analysts confirm cases, and the confirmed
cases become the next round of labels.
-->

<div class="fn">Illustrative scenario. No measured results.</div>

---

<!-- _class: compact -->

## Step 1: Graph Algorithms Turn Structure into Features

| **Algorithm** | **Fraud signal** | **In Neptune Analytics** |
|---|---|---|
| Weakly Connected Components | Customers sharing a device, phone, or address | Yes |
| Louvain, Leiden | Dense transaction communities | Yes |
| PageRank | Accounts at the center of money flow | Yes |
| Betweenness | Mule accounts that funds pass through | No |
| Triangle Count, Local Clustering Coefficient | Collusion rings closing triangles | No |
| K-Core Decomposition | The densest core of a ring | No |

<div class="callout"><strong>Write-back:</strong> Each score becomes a node property, such as <code>Account.betweenness</code>.</div>

<!--
A component of 40 customers on 2 devices is a candidate fraud ring.

Leiden guarantees each community is well connected. That keeps rings from
merging with legitimate neighbors.

Each score writes back as a node property, such as Customer.wccSize or
Account.betweenness.
-->

<div class="fn">Sources: R31, R34, R36, R37. Illustrative scenario. No measured results.</div>

---

## Step 2: Embeddings Capture Each Account's Role

- **FastRP:** FastRP is fast and scales to very large graphs.
- **GraphSAGE:** GraphSAGE embeds new accounts without full retraining.
- **HashGNN:** HashGNN mixes node properties with structure.
- **KNN:** KNN links confirmed fraudsters to their nearest neighbors.

<div class="callout"><strong>Analyst output:</strong> <code>SIMILAR_TO</code> relationships give a ranked review list.</div>

<!--
Two accounts with similar embeddings play similar structural roles, even if
they share no direct link.

FastRP is the usual first choice and the only embedding algorithm listed as
production-quality. GraphSAGE is inductive, so it can embed accounts as they
open. GraphSAGE and HashGNN are Beta. HashGNN combines properties such as
account age and transaction volume with graph structure.

The embedding becomes another feature on each node. It also feeds KNN, which
writes a SIMILAR_TO relationship from each confirmed fraudster to its
nearest unlabeled neighbors.
-->

<div class="fn">Sources: R31. Illustrative scenario. No measured results.</div>

---

## Step 3: Node Classification Scores Every Customer

1. **Feed in features** from Steps 1 and 2
2. **Split labeled nodes** into train and test sets
3. **Pick the best model** by F1 or accuracy
4. **Write `Customer.fraudScore`** with class and probability

<div class="callout"><strong>At authorization:</strong> One Cypher query reads the score and the recent neighbors.</div>

<!--
GDS runs cross-validation on the training split. For fraud, the right metric
is usually F1. Fraud is rare, so accuracy hides missed cases. Out-of-bag
error is reported for random forest only, so it cannot compare model types.

The score is now a property in the same database that serves transactions.
An authorization service can read it in the same Cypher query that checks
the account's recent neighbors.
-->

<div class="fn">Sources: R32, R33. Illustrative scenario. No measured results.</div>

---

## Step 4: Link Prediction Finds Links Not Yet in the Data

- **Hidden identities:** The model predicts `SAME_PERSON` pairs.
- **Next transfers:** The model predicts which accounts a mule pays next.
- **Quick baseline:** Adamic Adar and Resource Allocation come first.

<!--
Hidden identity links: the model learns from known SAME_PERSON pairs and
predicts new pairs of customers likely to be one person. This surfaces
synthetic identities that reused a device but changed every other detail.

Likely next transfers: analysts can watch or freeze those accounts before
money moves.

The topological link prediction functions give a quick baseline before you
train a full pipeline.
-->

<div class="fn">Sources: R31, R32. Illustrative scenario. No measured results.</div>

---

## Step 5: Each Cycle Sees More of the Ring

![w:1100](./images/gds-vs-neptune-analytics/fraud-ml-feedback-cycle.svg)

<!--
The next training run starts from a richer label set. It also starts from a
graph that now holds the SIMILAR_TO and SAME_PERSON links from the last
cycle. Each cycle finds rings the previous cycle could only partly see.
-->

<div class="fn">Illustrative scenario. No measured results.</div>

---

<!-- _class: compact -->

## The Same Pipeline on Neptune

| **Step** | **Neo4j** | **Neptune** |
|---|---|---|
| WCC, Louvain, Leiden, PageRank | GDS, same deployment | Neptune Analytics, a separate loaded graph |
| Betweenness, triangles, LCC, K-Core | GDS | Not in the Neptune Analytics algorithm pages reviewed. Custom code, or skip. |
| Node embeddings | FastRP, GraphSAGE, HashGNN, Node2Vec | Amazon Bedrock or GraphStorm, then import |
| KNN over embeddings | KNN writes `SIMILAR_TO` | `.vectors.topK.byNode` per node |
| Node classification | GDS pipeline | Neptune ML: export, train, deploy endpoint |
| Link prediction | GDS pipeline | Neptune ML, same steps |
| Score at authorization | One Cypher query | Neptune ML Gremlin inference query, or precomputed |

<!--
On Neptune, the separate loaded graph comes from S3 or a Neptune Database
snapshot. Embeddings come from Amazon Bedrock or GraphStorm, and the vectors are
imported afterward.

Node classification and link prediction both go through Neptune ML on
Neptune Database: export, process, train on SageMaker AI, then deploy an
endpoint.
-->

<div class="fn">Sources: R25, R34, R35, R44. Illustrative scenario. No measured results.</div>

---

## One Deployment vs. Four Services

<div class="cols">
<div>

### Neo4j

![w:540](./images/gds-vs-neptune-analytics/neo4j-one-deployment.svg)

</div>
<div>

### Neptune

![w:540](./images/gds-vs-neptune-analytics/neptune-four-services.svg)

</div>
</div>

- **On Neptune:** Each hop is a data copy, a bill, and a failure point.
- **On Neo4j:** Features, model, and scores live with the transactions.

<!--
On Neptune, the fraud pipeline spans Neptune Database, Neptune Analytics,
Amazon S3, and Amazon SageMaker AI. Each hop is a data copy, a separate bill,
and a separate failure point.

On Neo4j, the features, the model, and the scores live with the transaction
graph.
-->

<div class="fn">Sources: R1, R2, R25. Illustrative scenario. No measured results.</div>

---

## Tradeoffs to Weigh

- **GDS ML maturity:** Classification and link prediction are Beta.
- **Model depth:** Neptune ML trains GNNs. GDS pipelines don't.
- **Memory sizing:** GDS needs memory planning for large graphs.
- **Edge tasks:** Neptune ML classifies edges. GDS pipelines don't.

<!--
GDS ML maturity: node classification and link prediction pipelines are Beta,
and node regression is Alpha. Customers with strict production policies may
treat GDS pipelines as feature generators and train the final model in their
own ML platform.

Model depth: GDS pipelines train logistic regression, random forest, linear
regression, and multilayer perceptron models. Neptune ML trains graph neural
networks such as R-GCN. A team that needs a GNN will train it outside GDS,
often on GDS embeddings.

Memory sizing: GDS projects the graph into memory. The estimate mode exists
for that planning.

Edge tasks: transaction-level fraud scoring is an edge task. This matters
when the label lives on the transaction rather than the customer.
-->

<div class="fn">Sources: R25, R32, R33.</div>

---

## What Each Product Brings

| | **Strength** |
|---|---|
| **Neo4j GDS** | 46 production-quality entries, embeddings, and ML pipelines beside the live graph |
| **Neptune Analytics** | Core centrality, community, path, and vector search on a loaded copy |
| **Neptune ML** | Graph neural networks and edge tasks, trained on SageMaker AI |

<div class="callout"><strong>For fraud:</strong> Features, embeddings, and scores belong next to the transactions they score.</div>

<!--
Neptune Analytics and GDS share the algorithms counted on the earlier
slides. GDS adds the density, path, and embedding algorithms that the fraud
pipeline uses. Neptune ML adds graph neural networks and edge tasks,
at the cost of a SageMaker AI pipeline and a Neptune Database dependency.
-->

<div class="fn">Sources: R31, R34, R25. Estimate: C7.</div>

---

<!-- _class: dense -->

## Reading the Numbers: Estimates

- **Estimates:** Every dollar figure derived here is an estimate from public list prices in us-east-1 at 730 hours per month.
- **Not a quote:** An estimate is not a quote.
- **Counts:** Algorithm counts depend on a counting rule. Calculation C7 states the rule.
- **Vendor claims:** A figure quoted from AWS or Neo4j is that vendor's claim. The slide names the source.
- **Illustrative slides:** The fraud walkthrough uses synthetic data. It shows no measured results.

### Assumptions that move the results

| **Assumption** | **Effect** |
|---|---|
| Region | Rates differ by Region. This deck uses us-east-1 |
| Instance family | Rates differ by family and size |
| I/O volume | It sets the break-even between Neptune Standard and I/O-Optimized |
| Hours per month | This deck uses 730. AWS examples use 720 |
| Savings Plans rate | It depends on the product, the term, and the payment option |

<div class="fn">Sources: C1 to C7. Public sources only, checked 2026-12-11.</div>

<!--
The price figures come from the AWS Price List, version 20261127021623,
published 2026-11-27, and from the Neo4j pricing page.

Not covered by this deck: AWS pages on an MCP server, the AWS GraphRAG
Toolkit, Lambda integrations, and Neptune certifications. These are gaps in
the pages reviewed, not claims that the features are missing.
-->

---

<!-- _class: refs -->

## References R1 to R22

- **R1** [Neptune: architectural differences from Neo4j](https://docs.aws.amazon.com/neptune/latest/userguide/migration-architectural-differences.html)
- **R2** [Neptune Analytics: create a graph from Neptune](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/bulk-import-create-from-neptune.html)
- **R3** [AWS: Neptune Graph Sessions generally available](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available/)
- **R4** [Neptune: engine release 1.5.0.0](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.5.0.0.html)
- **R5** [Neptune: storage and indexing](https://docs.aws.amazon.com/neptune/latest/userguide/feature-overview-storage-indexing.html)
- **R6** [Neptune: openCypher compliance](https://docs.aws.amazon.com/neptune/latest/userguide/feature-opencypher-compliance.html)
- **R7** [Neptune: application migration from Neo4j](https://docs.aws.amazon.com/neptune/latest/userguide/migration-app-migration.html)
- **R8** [Neptune: load data with a query](https://docs.aws.amazon.com/neptune/latest/userguide/load-data-via-query.html)
- **R9** [Neptune: engine release 1.4.7.0](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.7.0.html)
- **R10** [Neptune: migration compatibility with Neo4j](https://docs.aws.amazon.com/neptune/latest/userguide/migration-compatibility.html)
- **R11** [Neptune: query queuing](https://docs.aws.amazon.com/neptune/latest/userguide/access-graph-queuing.html)
- **R12** [Neptune: Serverless capacity scaling](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-capacity-scaling.html)
- **R13** [AWS: Neptune Serverless on Graviton4](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-neptune-serverless-r8g-generally-available)
- **R14** [Neptune: Global Database](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html)
- **R15** [Neptune: pricing](https://aws.amazon.com/neptune/pricing/)
- **R16** [Neptune: FAQs](https://aws.amazon.com/neptune/faqs/)
- **R17** [AWS: Database Savings Plans](https://aws.amazon.com/savingsplans/database-pricing/)
- **R18** [AWS Price List: Neptune, us-east-1, version 20261127021623](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonNeptune/current/us-east-1/index.json)
- **R19** [AWS Price List: Neptune offer index](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonNeptune/current/index.json)
- **R20** [Neo4j: pricing](https://neo4j.com/pricing/)
- **R21** [Neptune: tag-based access control](https://docs.aws.amazon.com/neptune/latest/userguide/iam-data-tbac.html)
- **R22** [AWS: European Sovereign Cloud initial services](https://aws.amazon.com/blogs/security/announcing-initial-services-available-in-the-aws-european-sovereign-cloud-backed-by-the-full-power-of-aws/)

<div class="fn">All links checked on 2026-12-11. Public pages only.</div>

<!--
R1 https://docs.aws.amazon.com/neptune/latest/userguide/migration-architectural-differences.html
R2 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/bulk-import-create-from-neptune.html
R3 https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available/
R4 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.5.0.0.html
R5 https://docs.aws.amazon.com/neptune/latest/userguide/feature-overview-storage-indexing.html
R6 https://docs.aws.amazon.com/neptune/latest/userguide/feature-opencypher-compliance.html
R7 https://docs.aws.amazon.com/neptune/latest/userguide/migration-app-migration.html
R8 https://docs.aws.amazon.com/neptune/latest/userguide/load-data-via-query.html
R9 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.7.0.html
R10 https://docs.aws.amazon.com/neptune/latest/userguide/migration-compatibility.html
R11 https://docs.aws.amazon.com/neptune/latest/userguide/access-graph-queuing.html
R12 https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-capacity-scaling.html
R13 https://aws.amazon.com/about-aws/whats-new/2026/11/aws-neptune-serverless-r8g-generally-available
R14 https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html
R15 https://aws.amazon.com/neptune/pricing/
R16 https://aws.amazon.com/neptune/faqs/
R17 https://aws.amazon.com/savingsplans/database-pricing/
R18 https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonNeptune/current/us-east-1/index.json
R19 https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonNeptune/current/index.json
R20 https://neo4j.com/pricing/
R21 https://docs.aws.amazon.com/neptune/latest/userguide/iam-data-tbac.html
R22 https://aws.amazon.com/blogs/security/announcing-initial-services-available-in-the-aws-european-sovereign-cloud-backed-by-the-full-power-of-aws/
-->

---

<!-- _class: refs -->

## References R23 to R44

- **R23** [Neptune: SLA](https://aws.amazon.com/neptune/sla/)
- **R24** [Neptune Analytics: vector index](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-index.html)
- **R25** [Neptune ML overview](https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning.html)
- **R26** [Neptune: migrating from Neo4j, general](https://docs.aws.amazon.com/neptune/latest/userguide/migrating-from-neo4j-general.html)
- **R27** [Neptune Analytics: exporting data](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/exporting-data.html)
- **R28** [Neptune: Graph Explorer](https://docs.aws.amazon.com/neptune/latest/userguide/visualization-graph-explorer.html)
- **R29** [Neptune: engine releases](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html)
- **R30** [Neptune: engine release 1.4.8.0](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.8.0.html)
- **R31** [Neo4j GDS: algorithm reference, 2026.11](https://neo4j.com/docs/graph-data-science/current/operations-reference/algorithm-references/)
- **R32** [Neo4j GDS: machine learning pipelines](https://neo4j.com/docs/graph-data-science/current/machine-learning/machine-learning/)
- **R33** [Neo4j GDS: training methods](https://neo4j.com/docs/graph-data-science/current/machine-learning/training-methods/)
- **R34** [Neptune Analytics: algorithms overview](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/algorithms.html)
- **R35** [Neptune Analytics: vector similarity](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-similarity.html)
- **R36** [Neptune Analytics: centrality](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/centrality-algorithms.html)
- **R37** [Neptune Analytics: clustering](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/clustering-algorithms.html)
- **R38** [Neptune Analytics: similarity](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/similarity-algorithms.html)
- **R39** [Neptune Analytics: vector similarity search](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vss-algorithms.html)
- **R40** [Neptune Analytics: miscellaneous procedures](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/custom-algorithms.html)
- **R41** [Neptune Analytics: breadth-first search](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/bfs-algorithms.html)
- **R42** [Neptune Analytics: shortest paths](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/sssp-algorithms.html)
- **R43** [Neptune Analytics: EgoNet](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/egonet.html)
- **R44** [Neptune ML: inference queries](https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning-inference-queries.html)

<div class="fn">All links checked on 2026-12-11. Public pages only.</div>

<!--
R23 https://aws.amazon.com/neptune/sla/
R24 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-index.html
R25 https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning.html
R26 https://docs.aws.amazon.com/neptune/latest/userguide/migrating-from-neo4j-general.html
R27 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/exporting-data.html
R28 https://docs.aws.amazon.com/neptune/latest/userguide/visualization-graph-explorer.html
R29 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html
R30 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.8.0.html
R31 https://neo4j.com/docs/graph-data-science/current/operations-reference/algorithm-references/
R32 https://neo4j.com/docs/graph-data-science/current/machine-learning/machine-learning/
R33 https://neo4j.com/docs/graph-data-science/current/machine-learning/training-methods/
R34 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/algorithms.html
R35 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-similarity.html
R36 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/centrality-algorithms.html
R37 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/clustering-algorithms.html
R38 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/similarity-algorithms.html
R39 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vss-algorithms.html
R40 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/custom-algorithms.html
R41 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/bfs-algorithms.html
R42 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/sssp-algorithms.html
R43 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/egonet.html
R44 https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning-inference-queries.html
-->

---

<!-- _class: refs -->

## References R45 to R66

- **R45** [Neptune: storage index rebuild](https://docs.aws.amazon.com/neptune/latest/userguide/storage-index-rebuild.html)
- **R46** [Neptune: engine release 1.4.6.1](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.1.html)
- **R47** [Neptune: engine release 1.4.6.3](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.3.html)
- **R48** [Neptune: engine release 1.4.8.1](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.8.1.html)
- **R49** [Neptune: engine release 1.5.0.1](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.5.0.1.html)
- **R50** [Neptune Analytics: Graph Explorer](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/graph-explorer-tool.html)
- **R51** [AWS: Neptune tag-based access control launch](https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-neptune-tbac/)
- **R52** [Neptune Analytics: graph types](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/gettingStarted-graph-types.html)
- **R53** [Neo4j: what is Neo4j](https://neo4j.com/docs/getting-started/whats-neo4j/)
- **R54** [Neo4j Aura documentation](https://neo4j.com/docs/aura/)
- **R55** [Neo4j Aura: quotas and limits](https://neo4j.com/docs/aura/quotas-and-limits/)
- **R56** [Neo4j GDS: installation](https://neo4j.com/docs/graph-data-science/current/installation/)
- **R57** [Neo4j GDS: introduction](https://neo4j.com/docs/graph-data-science/current/introduction/)
- **R58** [Neo4j Aura Graph Analytics: overview](https://neo4j.com/docs/aura/graph-analytics/)
- **R59** [Neo4j Aura Graph Analytics: sessions](https://neo4j.com/docs/aura/graph-analytics/aga/)
- **R60** [Neo4j Aura: alternative GDS deployments](https://neo4j.com/docs/aura/graph-analytics/alternative-deployments/)
- **R61** [Neo4j GDS: production deployment in a cluster](https://neo4j.com/docs/graph-data-science/current/production-deployment/neo4j-cluster/)
- **R62** [Neo4j: Cypher overview](https://neo4j.com/docs/cypher-manual/current/introduction/cypher-overview/)
- **R63** [Neo4j: Cypher manual introduction](https://neo4j.com/docs/cypher-manual/current/introduction/)
- **R64** [Neo4j: GQL conformance](https://neo4j.com/docs/cypher-manual/current/appendix/gql-conformance/)
- **R65** [Neo4j: Bolt protocol](https://neo4j.com/docs/bolt/current/bolt/)
- **R66** [Neo4j: create applications](https://neo4j.com/docs/create-applications/)

<div class="fn">All links checked on 2026-12-11. Public pages only.</div>

<!--
R45 https://docs.aws.amazon.com/neptune/latest/userguide/storage-index-rebuild.html
R46 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.1.html
R47 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.6.3.html
R48 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.4.8.1.html
R49 https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases-1.5.0.1.html
R50 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/graph-explorer-tool.html
R51 https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-neptune-tbac/
R52 https://docs.aws.amazon.com/neptune-analytics/latest/userguide/gettingStarted-graph-types.html
R53 https://neo4j.com/docs/getting-started/whats-neo4j/
R54 https://neo4j.com/docs/aura/
R55 https://neo4j.com/docs/aura/quotas-and-limits/
R56 https://neo4j.com/docs/graph-data-science/current/installation/
R57 https://neo4j.com/docs/graph-data-science/current/introduction/
R58 https://neo4j.com/docs/aura/graph-analytics/
R59 https://neo4j.com/docs/aura/graph-analytics/aga/
R60 https://neo4j.com/docs/aura/graph-analytics/alternative-deployments/
R61 https://neo4j.com/docs/graph-data-science/current/production-deployment/neo4j-cluster/
R62 https://neo4j.com/docs/cypher-manual/current/introduction/cypher-overview/
R63 https://neo4j.com/docs/cypher-manual/current/introduction/
R64 https://neo4j.com/docs/cypher-manual/current/appendix/gql-conformance/
R65 https://neo4j.com/docs/bolt/current/bolt/
R66 https://neo4j.com/docs/create-applications/
-->

---

<!-- _class: refs -->

## References R67 to R88

- **R67** [Neo4j: clustering introduction](https://neo4j.com/docs/operations-manual/current/clustering/introduction/)
- **R68** [Neo4j Aura: secondaries](https://neo4j.com/docs/aura/managing-instances/secondaries/)
- **R69** [Neo4j: property sharding overview](https://neo4j.com/docs/operations-manual/current/scalability/sharded-property-databases/overview/)
- **R70** [Neo4j blog: Infinigraph generally available](https://neo4j.com/blog/graph-database/infinigraph-is-generally-available/)
- **R71** [Neo4j: Cypher and Neo4j, ACID](https://neo4j.com/docs/cypher-manual/current/introduction/cypher-neo4j/)
- **R72** [Neo4j: concurrent data access](https://neo4j.com/docs/operations-manual/current/database-internals/concurrent-data-access/)
- **R73** [Neo4j: vector indexes](https://neo4j.com/docs/cypher-manual/current/indexes/semantic-indexes/vector-indexes/)
- **R74** [Neo4j: Cypher SEARCH clause](https://neo4j.com/docs/cypher-manual/current/clauses/search/)
- **R75** [Neo4j: neo4j-graphrag for Python](https://neo4j.com/docs/neo4j-graphrag-python/current/)
- **R76** [Neo4j: MCP server documentation](https://neo4j.com/docs/mcp/current/)
- **R77** [Neo4j MCP server repository](https://github.com/neo4j/mcp)
- **R78** [Neo4j Labs: LangChain integration](https://neo4j.com/labs/genai-ecosystem/langchain/)
- **R79** [Neo4j Labs: deploy the MCP server to AgentCore](https://neo4j.com/labs/genai-ecosystem/genai-frameworks/aws-agentcore-marketplace/)
- **R80** [Neo4j: Amazon Bedrock integration press release, 2023](https://neo4j.com/press-releases/neo4j-aws-bedrock-integration/)
- **R81** [Neo4j GDS: node embeddings](https://neo4j.com/docs/graph-data-science/current/machine-learning/node-embeddings/)
- **R82** [Neo4j Browser](https://neo4j.com/docs/browser/)
- **R83** [Neo4j Aura: Query tool](https://neo4j.com/docs/aura/query/introduction/)
- **R84** [Neo4j Bloom](https://neo4j.com/docs/bloom-user-guide/current/)
- **R85** [Neo4j Workspace](https://neo4j.com/product/workspace/)
- **R86** [Neo4j Data Importer](https://neo4j.com/docs/data-importer/current/)
- **R87** [Neo4j Cypher Shell](https://neo4j.com/docs/operations-manual/current/cypher-shell/)
- **R88** [Neo4j Desktop](https://neo4j.com/docs/desktop/current/)

<div class="fn">All links checked on 2026-12-11. Public pages only.</div>

<!--
R67 https://neo4j.com/docs/operations-manual/current/clustering/introduction/
R68 https://neo4j.com/docs/aura/managing-instances/secondaries/
R69 https://neo4j.com/docs/operations-manual/current/scalability/sharded-property-databases/overview/
R70 https://neo4j.com/blog/graph-database/infinigraph-is-generally-available/
R71 https://neo4j.com/docs/cypher-manual/current/introduction/cypher-neo4j/
R72 https://neo4j.com/docs/operations-manual/current/database-internals/concurrent-data-access/
R73 https://neo4j.com/docs/cypher-manual/current/indexes/semantic-indexes/vector-indexes/
R74 https://neo4j.com/docs/cypher-manual/current/clauses/search/
R75 https://neo4j.com/docs/neo4j-graphrag-python/current/
R76 https://neo4j.com/docs/mcp/current/
R77 https://github.com/neo4j/mcp
R78 https://neo4j.com/labs/genai-ecosystem/langchain/
R79 https://neo4j.com/labs/genai-ecosystem/genai-frameworks/aws-agentcore-marketplace/
R80 https://neo4j.com/press-releases/neo4j-aws-bedrock-integration/
R81 https://neo4j.com/docs/graph-data-science/current/machine-learning/node-embeddings/
R82 https://neo4j.com/docs/browser/
R83 https://neo4j.com/docs/aura/query/introduction/
R84 https://neo4j.com/docs/bloom-user-guide/current/
R85 https://neo4j.com/product/workspace/
R86 https://neo4j.com/docs/data-importer/current/
R87 https://neo4j.com/docs/operations-manual/current/cypher-shell/
R88 https://neo4j.com/docs/desktop/current/
-->

---

<!-- _class: refs -->

## References R89 to R106

- **R89** [Neo4j GDS Python client](https://neo4j.com/docs/graph-data-science-client/current/)
- **R90** [Neo4j GDS Python client: Aura Graph Analytics](https://neo4j.com/docs/graph-data-science-client/current/aura-graph-analytics/)
- **R91** [Neo4j Aura: billing dimensions](https://neo4j.com/docs/aura/billing/billing-dimensions/)
- **R92** [Neo4j: open core and licensing](https://neo4j.com/open-core-and-neo4j/)
- **R93** [Neo4j Aura: cloud providers and marketplaces](https://neo4j.com/docs/aura/cloud-providers/)
- **R94** [Neo4j: authentication and authorization](https://neo4j.com/docs/operations-manual/current/authentication-authorization/)
- **R95** [Neo4j: manage privileges](https://neo4j.com/docs/operations-manual/current/authentication-authorization/manage-privileges/)
- **R96** [Neo4j Aura: encryption](https://neo4j.com/docs/aura/security/encryption/)
- **R97** [Neo4j Aura: customer-managed keys](https://neo4j.com/docs/aura/security/customer-managed-keys/)
- **R98** [Neo4j Aura: private endpoints](https://neo4j.com/docs/aura/security/private-endpoints/)
- **R99** [Neo4j Aura: single sign-on](https://neo4j.com/docs/aura/security/single-sign-on/)
- **R100** [Neo4j Aura: log forwarding](https://neo4j.com/docs/aura/logging/log-forwarding/)
- **R101** [Neo4j Trust Center](https://trust.neo4j.com/)
- **R102** [Neo4j: upgrade and migration guide](https://neo4j.com/docs/upgrade-migration-guide/current/)
- **R103** [Neo4j: database release notes](https://neo4j.com/release-notes/database/)
- **R104** [Neo4j GDS: supported Neo4j versions](https://neo4j.com/docs/graph-data-science/current/installation/supported-neo4j-versions/)
- **R105** [Neo4j GDS: release 2026.11.0](https://neo4j.com/release-notes/gds/graph-data-science-2026-11-0/)
- **R106** [Neo4j blog: Neo4j 5 LTS](https://neo4j.com/blog/developer/neo4j-v5-lts-evolution/)

<div class="fn">All links checked on 2026-12-11. Public pages only.</div>

<!--
R89 https://neo4j.com/docs/graph-data-science-client/current/
R90 https://neo4j.com/docs/graph-data-science-client/current/aura-graph-analytics/
R91 https://neo4j.com/docs/aura/billing/billing-dimensions/
R92 https://neo4j.com/open-core-and-neo4j/
R93 https://neo4j.com/docs/aura/cloud-providers/
R94 https://neo4j.com/docs/operations-manual/current/authentication-authorization/
R95 https://neo4j.com/docs/operations-manual/current/authentication-authorization/manage-privileges/
R96 https://neo4j.com/docs/aura/security/encryption/
R97 https://neo4j.com/docs/aura/security/customer-managed-keys/
R98 https://neo4j.com/docs/aura/security/private-endpoints/
R99 https://neo4j.com/docs/aura/security/single-sign-on/
R100 https://neo4j.com/docs/aura/logging/log-forwarding/
R101 https://trust.neo4j.com/
R102 https://neo4j.com/docs/upgrade-migration-guide/current/
R103 https://neo4j.com/release-notes/database/
R104 https://neo4j.com/docs/graph-data-science/current/installation/supported-neo4j-versions/
R105 https://neo4j.com/release-notes/gds/graph-data-science-2026-11-0/
R106 https://neo4j.com/blog/developer/neo4j-v5-lts-evolution/
-->

---

<!-- _class: dense -->

## Calculations 1: Serverless, Analytics, and instances

| **ID** | **Estimate** | **Inputs** | **Formula and result** | **Assumptions and caveats** |
|---|---|---|---|---|
| C1 | Serverless floor | $0.1608 per NCU-hour, Neptune Standard, us-east-1 | 1.0 NCU x $0.1608 x 730 h = $117.38 per month | At 720 h the floor is $115.78. The I/O-Optimized rate is $0.217 per NCU-hour. One NCU is about 2 GB of memory, so 128 NCU is 256 GB. The rate comes from the AWS Price List. |
| C2 | Neptune Analytics minimum | $0.03 per m-NCU-hour, us-east-1 | 16 m-NCU x $0.03 = $0.48 per hour. At 730 h that is $350.40 per month. | Paused graphs bill at 10%, which is $0.048 per hour. The largest size, 24,576 m-NCU, lists at $737.28 per hour. |
| C3 | Three db.r8g.2xlarge instances | $1.104 per hour on demand, Neptune Standard, us-east-1 | 3 x $1.104 = $3.312 per hour. Per month, $3.312 x 730 = $2,417.76. Per year, $3.312 x 8,760 = $29,013.12. | Instance charges only. This is a worked example. It excludes storage, I/O, backup, and data transfer. |

<div class="fn">Estimate from list prices in us-east-1 at 730 hours per month. This is not a quote. Price List version 20261127021623. Items: C1, C2, C3.</div>

---

<!-- _class: dense -->

## Calculations 2: I/O-Optimized and break-even

| **ID** | **Estimate** | **Inputs** | **Formula and result** | **Assumptions and caveats** |
|---|---|---|---|---|
| C4 | I/O-Optimized ratios | Price List values, us-east-1 | Instance: $1.4904 against $1.104 is 1.35x. Storage: $0.225 against $0.10 is 2.25x. | The ratios are for db.r8g.2xlarge only. Other instance types were not checked, and the slides state no general instance premium. |
| C5 | Break-even, Standard vs. I/O-Optimized | Rates from C4. I/O at $0.20 per 1M requests. | Break-even when the Standard I/O charge equals 0.35 x instance cost + 1.25 x storage cost. For C3 at 730 h with no storage: extra cost $846.22, break-even 4,231M requests per month, I/O share of the Standard bill 846.22 / 3,264 = 25.9%. With 1,000 GB of storage: extra cost $971.22, break-even 4.86 billion requests, share 27.8%. | The 25.9% result matches AWS's 25% threshold. With no storage, savings equal 1 - 1.35 x (1 - s), where s is the I/O share. That gives 0% at 25.9% and 40% at 55.6%. AWS's "up to 40%" is AWS's claim and is not a derived ceiling. |

<div class="fn">Estimate from list prices in us-east-1 at 730 hours per month. This is not a quote. Price List version 20261127021623. Items: C4, C5.</div>

---

<!-- _class: dense -->

## Calculations 3: Aura and algorithm counts

| **ID** | **Estimate** | **Inputs** | **Formula and result** | **Assumptions and caveats** |
|---|---|---|---|---|
| C6 | Aura Professional minimum | $0.09 per GB-hour, 1 GB minimum, Neo4j pricing page | 1 GB x $0.09 x 730 h = $65.70 per month | The GB unit is instance RAM. Business Critical starts at $0.20 per GB-hour with a 2 GB minimum, which is $292.00 per month. The price includes storage, I/O, backup, and data transfer. Aura rates and Neptune instance rates use different memory sizes, so they are not compared. |
| C7 | Algorithm counts | GDS 2026.11 category pages for centrality, community detection, path finding, similarity, DAG, node embeddings, and topological link prediction. AWS: "over 25 optimized graph algorithms and variants". | The category pages group entries by quality tier. Production-quality entries: 11 centrality, 17 community detection, 17 path finding including Longest Path, and 1 node embedding, FastRP. That gives 46. The similarity and DAG pages carry no tier label. They list 4 similarity algorithms and Topological Sort. GraphSAGE, Node2Vec, and HashGNN are Beta. The 6 topological link prediction algorithms are Alpha. | The deck states 46 production-quality entries and does not add the unlabeled similarity and DAG entries to that total. The Similarity slide counts 12 functions, 4 shared with Neptune Analytics and 8 GDS only. Neptune Analytics has three utility procedures beyond its algorithms. |

<div class="fn">Estimate from list prices in us-east-1 at 730 hours per month. This is not a quote. Price List version 20261127021623. Items: C6, C7.</div>

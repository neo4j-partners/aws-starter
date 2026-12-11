# Neo4j vs. Amazon Neptune: Deck Outline

Deck: `current/gds-vs-neptune-analytics.md`. The file name is unchanged so that existing links and image paths keep working.

## Rules

- **Public sources only:** Every claim has a public URL in the References. The deck names no customers and cites no private or pre-release material.
- **Estimates:** Dollar figures are estimates from us-east-1 list prices at 730 hours per month. Each estimate slide carries that caveat, and the References show each calculation.
- **Footnotes:** Each content slide ends with a footnote that points to the References. Fraud walkthrough slides say "Illustrative scenario. No measured results."
- **GDS count:** The deck states 46 production-quality entries from the GDS category pages. Similarity and DAG entries carry no tier label, GraphSAGE, Node2Vec, and HashGNN are Beta, and topological link prediction is Alpha.
- **Gaps:** A Neptune cell that reads "Not covered by the pages reviewed for this deck" marks a gap in the review. It is not a claim that the feature is missing.

## Slides

### Part 1: Platform comparison

1. Neo4j vs. Amazon Neptune
2. Agenda
3. Ecosystem and AI Integration: GraphRAG and Agents
4. Ecosystem and AI Integration: Vector Search and ML
5. Product Map
6. Data Model and Query Languages
7. Where Each Product Runs
8. Architecture and Scale
9. Transactions and Consistency
10. Deployment and Pricing Model
11. Security and Compliance
12. Tooling
13. Maturity and Release Cadence
14. openCypher Compatibility
15. Part 1 Summary

### Part 2: Graph analytics deep dive

16. Part 2: Graph Analytics Deep Dive
17. Graph Analytics at a Glance
18. Execution Modes: Five in GDS, Two in Neptune Analytics
19. Algorithm Coverage by Category
20. Centrality: Four Shared, Five GDS Only
21. Community Detection: Five Shared, Thirteen GDS Only
22. Similarity: Pairs in Neptune Analytics, All Nodes in GDS
23. Path Finding: Three Shared, Two Neptune Only, Fifteen GDS Only
24. Graph Structure and Utility Procedures
25. Node Embeddings: GDS Computes Them, Neptune Analytics Imports Them
26. Vector Search: Both Products Have It
27. Predictive ML: GDS Pipelines vs. Neptune ML
28. What It Takes to Read a Prediction

### Part 3: Fraud detection walkthrough

29. Worked Example: Fraud Detection with Graph ML
30. Fraud Is a Relationship Problem
31. The Example Fraud Graph
32. The Five-Step Graph ML Pipeline
33. Step 1: Graph Algorithms Turn Structure into Features
34. Step 2: Embeddings Capture Each Account's Role
35. Step 3: Node Classification Scores Every Customer
36. Step 4: Link Prediction Finds Links Not Yet in the Data
37. Step 5: Each Cycle Sees More of the Ring
38. The Same Pipeline on Neptune

### Close

39. One Deployment vs. Four Services
40. Tradeoffs to Weigh
41. What Each Product Brings

### References and calculations

42. Reading the Numbers: Estimates
43. References R1 to R22
44. References R23 to R44
45. References R45 to R66
46. References R67 to R88
47. References R89 to R106
48. Calculations 1: Serverless, Analytics, and instances
49. Calculations 2: I/O-Optimized and break-even
50. Calculations 3: Savings Plans, Aura, and algorithm counts

## Open items

- **Gallery and README:** `README.md` and the theme gallery still describe the deck as GDS vs. Neptune Analytics.
- **Neptune gaps:** Reviewing AWS pages for an MCP server, the AWS GraphRAG Toolkit, certifications, SSO and audit logging, and workbench tooling would fill the gap cells.
- **Source conflicts:** Neo4j pages disagree on the Aura RAM ceiling, Marketplace billing, Private Endpoints for Business Critical, and the 5.26 LTS end date. The deck states both sides.

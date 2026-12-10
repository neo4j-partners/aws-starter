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
</style>

<!-- _class: lead -->

# Neo4j GDS vs. Amazon Neptune Analytics

## Graph algorithms, node embeddings, and predictive ML, side by side

<!--
This deck compares Neo4j Graph Data Science with Amazon Neptune Analytics.
It covers algorithm coverage by category, embeddings, vector search, and
predictive ML. The second half walks one fraud detection pipeline through
both products.

Sources were checked on 2026-12-08 against GDS docs version 2026.10, the
Neptune Analytics algorithm pages, and the Neptune ML user guide. The last
slide lists the links.
-->

---

## Two Graph Analytics Products at a Glance

| | **Neo4j GDS** | **Neptune Analytics** |
|---|---|---|
| **Algorithms** | 57 in the reference | Over 25 algorithms and variants |
| **Node embeddings** | FastRP, HashGNN, Node2Vec, GraphSAGE | None |
| **Predictive ML** | Classification, regression, link prediction | None |
| **Vector search** | Native vector indexes in Neo4j | HNSW index with `.vectors.*` |
| **Custom algorithms** | Pregel API in Java | None |

<!--
GDS lists 57 algorithms. That is 67 when the 12 similarity and link
prediction functions count one by one.

AWS describes Neptune Analytics as "over 25 optimized graph algorithms and
variants" in five categories, plus three utility procedures.

Predictive ML on the AWS side needs Neptune ML on Neptune Database, or
GraphStorm. Both run on Amazon SageMaker AI.

The Pregel API needs a deployed plugin, so it applies to self-managed Neo4j.
-->

---

## Where Each Product Runs

<div class="cols">
<div>

### Neo4j GDS

```text
+--- Neo4j deployment ---+
|                        |
|  Database              |
|    |        ^          |
| project   write        |
|    v        |          |
|  GDS in-memory graph   |
+------------------------+
```

</div>
<div>

### Neptune Analytics

```text
Neptune Database   Amazon S3
      |                |
   snapshot        bulk load
      \               /
       v             v
    Neptune Analytics
   separate graph engine
```

</div>
</div>

- **GDS:** GDS runs next to the data and writes results back.
- **Neptune Analytics:** Neptune Analytics loads a copy into its own engine.

<!--
GDS projects the graph into memory and runs algorithms in the same Neo4j
deployment. Results write back to the database the application already uses.

Neptune Analytics is a separate engine from Neptune Database. Data loads from
S3 or from a Neptune Database snapshot. The analytics graph is a copy, so the
results live there unless you move them back.
-->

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
GDS gives every algorithm the same set of modes. Mutate is useful for
chaining: run WCC, keep its result in the projection, then feed it to the
next algorithm without touching the database.

Neptune Analytics returns results or writes a vertex property through the
.mutate variant.
-->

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

Betweenness is the one most teams miss. Money mule accounts often score high
on it because funds flow through them. The fraud example later depends on it.
-->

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
-->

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
removal splits the graph. They are GDS only.

The utility procedures line up. Both products report degree statistics and a
summary of the graph and its schema.
-->

---

## Node Embeddings: GDS Computes Them, Neptune Analytics Imports Them

- **GDS:** GDS computes FastRP, HashGNN, Node2Vec, and GraphSAGE.
- **Maturity:** GraphSAGE is Beta.
- **Neptune Analytics:** Neptune Analytics stores and searches vectors only.
- **Vector sources:** The vectors come from Bedrock, GraphStorm, or elsewhere.

<div class="callout">AWS: vector search works on "embeddings imported from LLMs hosted in Amazon Bedrock, Graph Neural Networks (GNNs) in GraphStorm, or other sources."</div>

<!--
An embedding is a fixed-length vector that captures a node's position and
neighborhood in the graph. GDS computes those vectors in place. On AWS, a
separate system computes them and Neptune Analytics imports the result.
-->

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

---

<!-- _class: compact -->

## Predictive ML: GDS Pipelines vs. Neptune ML

| **Capability** | **Neo4j GDS** | **Neptune ML** |
|---|---|---|
| Node classification | Pipeline, Beta | Neptune Database only |
| Node regression | Pipeline, Alpha | Neptune Database only |
| Link prediction | Pipeline, Beta | Neptune Database only |
| Edge classification and regression | None | Neptune Database only |
| Models | Logistic regression, random forest, MLP, linear regression | R-GCN, TransE, DistMult, RotatE, custom |
| Training | GDS memory space | SageMaker AI with Deep Graph Library |

<div class="callout"><strong>Neptune Analytics:</strong> Neptune Analytics has no Neptune ML integration.</div>

<!--
GDS classification uses logistic regression and random forest, which are
Beta, or a multilayer perceptron, which is Alpha. Regression uses random
forest or linear regression, both Alpha. All of them train on graph features
and embeddings.

Neptune ML covers more task types than GDS, including edge tasks. It trains
graph neural networks such as R-GCN, and TransE, DistMult, and RotatE for
link prediction.
-->

---

## What It Takes to Read a Prediction

| | **Neo4j GDS** | **Neptune ML** |
|---|---|---|
| **Before first prediction** | Train a pipeline in GDS | Export, process, train, deploy an endpoint |
| **Read predictions** | Cypher, model catalog, or properties | Gremlin or SPARQL inference queries |
| **openCypher** | Cypher throughout | No openCypher inference |
| **Extra billing** | None beyond Neo4j | SageMaker AI training, transform, endpoint |

<!--
Neptune ML needs a data export, a SageMaker AI training job, and an
inference endpoint before a query can use a prediction. Real-time inductive
inference is Gremlin only.

On GDS, the trained model sits in the model catalog. Predictions stream back
through Cypher or write back as properties.
-->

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
Fraud detection is a strong fit for graph ML because fraud is a relationship
problem. Each signal on this slide is invisible in a single row. Rules catch
the patterns analysts already know. Graph ML learns the shape of known fraud
and scores accounts that match that shape.
-->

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

FastRP is the usual first choice. GraphSAGE is inductive, so it can embed
accounts as they open. It is Beta. HashGNN combines properties such as
account age and transaction volume with graph structure.

The embedding becomes another feature on each node. It also feeds KNN, which
writes a SIMILAR_TO relationship from each confirmed fraudster to its
nearest unlabeled neighbors.
-->

---

## Step 3: Node Classification Scores Every Customer

1. **Feed in features** from Steps 1 and 2
2. **Split labeled nodes** into train and test sets
3. **Pick the best model** by F1 or out-of-bag error
4. **Write `Customer.fraudScore`** with class and probability

<div class="callout"><strong>At authorization:</strong> One Cypher query reads the score and the recent neighbors.</div>

<!--
GDS runs cross-validation on the training split. For fraud, the right metric
is usually F1 or out-of-bag error. Fraud is rare, so accuracy hides missed
cases.

The score is now a property in the same database that serves transactions.
An authorization service can read it in the same Cypher query that checks
the account's recent neighbors.
-->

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

---

## Step 5: Each Cycle Sees More of the Ring

```text
Analysts review the highest scores
              |
              v
Confirmed cases become new labels
              |
              v
Retrain with SIMILAR_TO and SAME_PERSON links
              |
              v
Find rings the last cycle only partly saw
```

<!--
The next training run starts from a richer label set. It also starts from a
graph that now holds the SIMILAR_TO and SAME_PERSON links from the last
cycle. Each cycle finds rings the previous cycle could only partly see.
-->

---

<!-- _class: compact -->

## The Same Pipeline on Neptune

| **Step** | **Neo4j** | **Neptune** |
|---|---|---|
| WCC, Louvain, Leiden, PageRank | GDS, same deployment | Neptune Analytics, a separate loaded graph |
| Betweenness, triangles, LCC, K-Core | GDS | Not available. Custom code, or skip. |
| Node embeddings | FastRP, GraphSAGE, HashGNN, Node2Vec | GraphStorm or Neptune ML, then import |
| KNN over embeddings | KNN writes `SIMILAR_TO` | `.vectors.topK.byNode` per node |
| Node classification | GDS pipeline | Neptune ML: export, train, deploy endpoint |
| Link prediction | GDS pipeline | Neptune ML, same steps |
| Score at authorization | One Cypher query | Gremlin inference query, or precomputed |

<!--
On Neptune, the separate loaded graph comes from S3 or a Neptune Database
snapshot. Embeddings come from GraphStorm or Neptune ML on SageMaker AI, and
the vectors are imported afterward.

Node classification and link prediction both go through Neptune ML on
Neptune Database: export, process, train on SageMaker AI, then deploy an
endpoint.
-->

---

## One Deployment vs. Four Services

<div class="cols">
<div>

### Neo4j

```text
+--- Neo4j deployment ---+
|  transaction graph     |
|  algorithm features    |
|  embeddings and model  |
|  fraudScore            |
+------------------------+
```

</div>
<div>

### Neptune

```text
Neptune Database --> Amazon S3
     |                   |
  snapshot          SageMaker AI
     v              train, endpoint
Neptune Analytics
```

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

---

## What Each Product Brings

| | **Strength** |
|---|---|
| **Neo4j GDS** | 57 algorithms, embeddings, and ML pipelines beside the live graph |
| **Neptune Analytics** | Core centrality, community, path, and vector search on a loaded copy |
| **Neptune ML** | Graph neural networks and edge tasks, trained on SageMaker AI |

<div class="callout"><strong>For fraud:</strong> Features, embeddings, and scores belong next to the transactions they score.</div>

<!--
Neptune Analytics covers the core algorithms most teams start with. GDS
covers those plus the density, path, and embedding algorithms the fraud
pipeline relies on. Neptune ML adds graph neural networks and edge tasks,
at the cost of a SageMaker AI pipeline and a Neptune Database dependency.
-->

---

<!-- _class: compact -->

## Sources

- **Neo4j GDS:** [Algorithm reference, docs version 2026.10](https://neo4j.com/docs/graph-data-science/current/operations-reference/algorithm-references/)
- **Neo4j GDS:** [Machine learning pipelines](https://neo4j.com/docs/graph-data-science/current/machine-learning/machine-learning/) and [training methods](https://neo4j.com/docs/graph-data-science/current/machine-learning/training-methods/)
- **Neptune Analytics:** [Algorithms overview](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/algorithms.html) and [vector similarity](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vector-similarity.html)
- **Neptune Analytics:** [Centrality](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/centrality-algorithms.html), [clustering](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/clustering-algorithms.html), [similarity](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/similarity-algorithms.html), [VSS](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/vss-algorithms.html), and [misc. procedures](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/custom-algorithms.html)
- **Neptune Analytics:** [BFS](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/bfs-algorithms.html), [SSSP](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/sssp-algorithms.html), and [EgoNet](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/egonet.html)
- **Neptune ML:** [Overview](https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning.html) and [inference queries](https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning-inference-queries.html)

Sources checked on 2026-12-08.

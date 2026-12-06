"""
RJ Master Game Engineering & Binary Intelligence System
Module 5: Vector RAG & Semantic Academic Search Engine
Author: Rick Jefferson | RJ Business Solutions
"""

import os
import json
import math
import re
from typing import List, Dict, Any, Tuple


class AcademicRAGEngine:
    """Semantic Information Retrieval engine indexing academic research papers,
    tools, and engineering specifications.
    """

    def __init__(self, json_path: str = None):
        if json_path is None:
            json_path = os.path.join(os.path.dirname(__file__), "5_academic_papers", "master_decompilation_papers.json")
        self.json_path = json_path
        self.documents = []
        self.vocabulary = set()
        self.idf = {}
        self.doc_vectors = []
        self._build_index()

    def _tokenize(self, text: str) -> List[str]:
        return re.findall(r"\b[a-zA-Z0-9_]{3,}\b", text.lower())

    def _build_index(self):
        if not os.path.exists(self.json_path):
            return

        with open(self.json_path, "r", encoding="utf-8") as f:
            self.documents = json.load(f)

        num_docs = len(self.documents)
        if num_docs == 0:
            return

        doc_freq = {}
        tokenized_docs = []

        for doc in self.documents:
            text = f"{doc.get('title', '')} {doc.get('abstract', '')}"
            tokens = self._tokenize(text)
            tokenized_docs.append(tokens)
            unique_tokens = set(tokens)
            for t in unique_tokens:
                doc_freq[t] = doc_freq.get(t, 0) + 1
                self.vocabulary.add(t)

        # Compute IDF
        for t, freq in doc_freq.items():
            self.idf[t] = math.log((num_docs + 1) / (freq + 1)) + 1.0

        # Compute TF-IDF vectors
        for tokens in tokenized_docs:
            vec = {}
            total_tokens = len(tokens) if tokens else 1
            tf = {}
            for t in tokens:
                tf[t] = tf.get(t, 0) + 1
            for t, count in tf.items():
                vec[t] = (count / total_tokens) * self.idf.get(t, 1.0)
            self.doc_vectors.append(vec)

    def search(self, query: str, top_k: int = 5) -> List[Tuple[Dict[str, Any], float]]:
        """Performs cosine-similarity semantic ranking against the academic corpus."""
        query_tokens = self._tokenize(query)
        if not query_tokens or not self.doc_vectors:
            return []

        q_tf = {}
        for t in query_tokens:
            q_tf[t] = q_tf.get(t, 0) + 1
        q_vec = {}
        for t, count in q_tf.items():
            if t in self.idf:
                q_vec[t] = (count / len(query_tokens)) * self.idf[t]

        # Calculate cosine similarity with each doc
        scores = []
        q_norm = math.sqrt(sum(v * v for v in q_vec.values())) if q_vec else 0.0

        if q_norm == 0.0:
            return []

        for idx, d_vec in enumerate(self.doc_vectors):
            dot_product = sum(q_vec[t] * d_vec.get(t, 0.0) for t in q_vec if t in d_vec)
            d_norm = math.sqrt(sum(v * v for v in d_vec.values()))
            similarity = (dot_product / (q_norm * d_norm)) if (q_norm * d_norm) > 0 else 0.0
            if similarity > 0.0:
                scores.append((self.documents[idx], round(similarity, 4)))

        scores.sort(key=lambda x: x[1], reverse=True)
        return scores[:top_k]


if __name__ == "__main__":
    rag = AcademicRAGEngine()
    results = rag.search("structural type inference in stripped binaries")
    print(f"Found {len(results)} matches:")
    for doc, score in results:
        print(f"[{score}] {doc['title']}")

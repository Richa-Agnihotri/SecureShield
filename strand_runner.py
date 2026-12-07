"""
strand_runner.py
-----------------
CLI bridge called by Node.js backend via child_process.spawn.
Runs G1, G2, G3, G4, G5, and G6 strand analyzers and outputs the fused result as JSON.

Usage:
  python strand_runner.py <apk_path_or_mock_id> [anthropic_api_key]

Outputs to stdout:
  { "g1": {...}, "g2": {...}, "g3": {...}, "g4": {...}, "g5": {...}, "g6": {...}, "fused_score": <int> }
"""

import json
import sys

from apk_extractor import APKExtractor
from g1_semantic import G1SemanticAnalyzer
from g2_permission import G2PermissionAnalyzer
from g3_linguistic_strand import analyze_g3
from g4_network import G4NetworkAnalyzer
from g5_temporal_strand import analyze_g5
from g6_lineage import G6LineageAnalyzer


def run(apk_path: str, api_key: str = None) -> dict:
    use_llm = bool(api_key)

    # Decompile and parse using centralized APKExtractor
    extractor = APKExtractor(apk_path)
    
    g1_result = G1SemanticAnalyzer(extractor, anthropic_api_key=api_key, use_llm=use_llm).analyze()
    g2_result = G2PermissionAnalyzer(extractor, anthropic_api_key=api_key, use_llm=use_llm).analyze()
    g3_result = analyze_g3(apk_path, api_key=api_key)
    g4_result = G4NetworkAnalyzer(extractor, anthropic_api_key=api_key, use_llm=use_llm).analyze()
    g5_result = analyze_g5(apk_path, api_key=api_key)
    g6_result = G6LineageAnalyzer(extractor, anthropic_api_key=api_key, use_llm=use_llm).analyze()

    # Weighted composite score using exact base weights from PDF Section 5:
    # G1: 20%, G2: 18%, G3: 15%, G4: 18%, G5: 14%, G6: 15%
    fused = round(
        g1_result["score"] * 0.20 +
        g2_result["score"] * 0.18 +
        g3_result["score"] * 0.15 +
        g4_result["score"] * 0.18 +
        g5_result["score"] * 0.14 +
        g6_result["score"] * 0.15
    )

    return {
        "g1": g1_result,
        "g2": g2_result,
        "g3": g3_result,
        "g4": g4_result,
        "g5": g5_result,
        "g6": g6_result,
        "fused_g1_g6_score": min(100, fused),
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python strand_runner.py <apk_path> [anthropic_api_key]"}))
        sys.exit(1)

    apk_path = sys.argv[1]
    api_key = sys.argv[2] if len(sys.argv) > 2 else None

    try:
        result = run(apk_path, api_key)
        print(json.dumps(result, indent=2))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)

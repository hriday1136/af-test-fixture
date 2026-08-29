import { useParams } from "react-router-dom";
import { benchmarkCases } from "./benchmarkCases";

export default function BenchmarkPage() {
  const { caseId } = useParams();
  const testCase = benchmarkCases.find((c) => c.id === caseId);

  if (!testCase) return <main><p>Unknown case: {caseId}</p></main>;

  return (
    <main>
      <h1>Benchmark {testCase.id}</h1>
      <p>Category: {testCase.category}</p>
      {testCase.render()}
    </main>
  );
}
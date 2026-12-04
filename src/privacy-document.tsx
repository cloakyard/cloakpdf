import { Layout } from "./components/Layout";
import PrivacyPolicy from "./components/PrivacyPolicy";
export function PrivacyDocument() {
  return (
    <div className="pdf-app">
      <Layout view="privacy">
        <PrivacyPolicy />
      </Layout>
    </div>
  );
}

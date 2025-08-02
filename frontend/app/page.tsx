export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            CI/CD Setup in Minutes, Not Days
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Stop wasting time on complex CI/CD configurations. Our AI-powered platform creates production-ready pipelines instantly.
          </p>
          
          <div className="space-y-4 mb-12">
            <div className="flex justify-center gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-3 border border-gray-300 rounded-lg w-80 focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
                Get Early Access
              </button>
            </div>
            <p className="text-sm text-gray-500">
              Be the first to know when we launch
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">5 Minute Setup</h3>
              <p className="text-gray-600">Connect your repo and deploy. No YAML files, no complex configs.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">AI-Powered</h3>
              <p className="text-gray-600">Automatically detects your stack and creates optimal pipelines.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Multi-Platform</h3>
              <p className="text-gray-600">Works with GitHub Actions, GitLab CI, Jenkins, and more.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
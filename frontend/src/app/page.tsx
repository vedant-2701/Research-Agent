import { ResearchForm } from "~/components/forms/ResearchForm";

export default function Home() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
            <div className="container mx-auto px-4 py-16">
                <div className="flex flex-col items-center">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Market Research Agent
                        </h1>
                        <p className="text-lg text-gray-600 max-w-xl">
                            Generate comprehensive market analysis reports powered by AI.
                            Enter your research parameters below.
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
                        <ResearchForm />
                    </div>

                    {/* Footer Info */}
                    <p className="mt-8 text-sm text-gray-500">
                        Reports include market trends, key players, charts, and sources.
                    </p>
                </div>
            </div>
        </main>
    );
}
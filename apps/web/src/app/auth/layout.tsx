export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
            <div className="w-full max-w-md space-y-4">
                <div className="flex flex-col items-center space-y-2 text-center">
                    <h1 className="text-2xl font-bold">Smart Freelancer</h1>
                </div>
                {children}
            </div>
        </div>
    );
}

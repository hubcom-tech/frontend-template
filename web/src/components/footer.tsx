export default function Footer() {
    return (
        <div className="flex flex-col items-center justify-center py-8 bg-background-primary px-6">
            <div className="w-full border-t  border-gray-700/20 mt-8 pt-6">
                <div className="w-full ">
                    <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center space-y-2 sm:space-y-0">
                        <p className="text-text-secondary text-sm text-center sm:text-left">© {new Date().getFullYear()} Template POS. All rights reserved.</p>
                        <p className="text-text-secondary text-sm text-center sm:text-left">Powered by <a href="#" className="text-primary">Next.js</a></p>
                    </div>
                </div>
            </div>
        </div>
    )
}
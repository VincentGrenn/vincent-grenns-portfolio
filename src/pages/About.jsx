function About() {
    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <div className="grid grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-bold">Gaming</h3>
                <p className="text-white mt-2">I like to play games.</p>
            </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <h3>Drawing</h3>
                    <p className="text-white mt-2">I used to draw a lot.</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <h3>3D Modeling</h3>
                    <p className="text-white mt-2">I do 3D modeling for games.</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">...</div>
                <div className="bg-white rounded-lg shadow p-6">...</div>
            </div>
        </div>
    );
}

export default About;
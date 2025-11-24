import relationsDiagram from "../images/Relations flow.jpeg";
import automationDiagram from "../images/Automation flow.jpeg";

export default function InfoPage() {
  return (
    <section className="py-4 px-4 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase font-brand text-green-800 mb-2">
            About NAMS
          </h1>
          <p className="text-xl text-gray-600 font-semibold">
            Namma sristi — Zero Utilization
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Vision & Mission */}
          <div className="space-y-6">
            {/* Vision Card */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">🎆</span>
                </div>
                <h3 className="text-xl font-bold text-blue-700">Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To establish itself as a trustworthy institution preferred by grower members for the sale of their food products and other produce.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold text-green-700">Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To set up and operationalize a grading and packing unit for the members to sell their produce at remunerative prices.
              </p>
            </div>
          </div>

          {/* Right Column - Objectives */}
          <div>
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">📝</span>
                </div>
                <h3 className="text-xl font-bold text-red-700">Objectives</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <span className="text-red-600 text-sm font-bold">1</span>
                  </div>
                  <span className="text-gray-700 leading-relaxed">
                    Procuring food products and other produce grown by member cultivators and, if necessary, from other growers on an agency basis or on outright purchase basis.
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <span className="text-red-600 text-sm font-bold">2</span>
                  </div>
                  <span className="text-gray-700 leading-relaxed">
                    To enable aggregation and value addition to the product to realize better market prices for the benefit of members.
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <span className="text-red-600 text-sm font-bold">3</span>
                  </div>
                  <span className="text-gray-700 leading-relaxed">
                    Providing sale of food products and other produce grown by member cultivators and to advance loans to members on the pledge of goods.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Process Flow Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Our Process Flow
          </h2>
          <p className="text-gray-600">Understanding NAMS Operations</p>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Relations Flow</h3>
            <img
              src={relationsDiagram}
              alt="NAMS Relations Flow"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Automation Flow</h3>
            <img
              src={automationDiagram}
              alt="NAMS Automation Flow"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

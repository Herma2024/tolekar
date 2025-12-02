import React from 'react'

const essaie = () => {
  return (
      <div className="flex items-start gap-12">
      {/* Image */}
      <img
        src="/images/bg.png"           // ton image dans /public
        alt="illustration"
        className="w-[350px] h-[350px] rounded-3xl object-cover"
      />
      {/* Texte */}
      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-lg">Erat at semper</h3>
          <p className="text-gray-600">
            Non amet fermentum est in enim at sit ullamcorper...
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">Urna nec vivamus risus duis arcu</h3>
          <p className="text-gray-600">
            Aliquam adipiscing velit semper morbi…
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">Lobortis euismod imperdiet tempus</h3>
          <p className="text-gray-600">
            Viverra scelerisque mauris et nullam molestie…
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">Cras nulla aliquet nam eleifend amet et</h3>
          <p className="text-gray-600">
            Aliquam adipiscing velit semper morbi…
          </p>
        </div>
      </div>
    </div>
  )
}

export default essaie
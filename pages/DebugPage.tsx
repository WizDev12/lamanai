import { useEffect, useState } from 'react';

export function DebugPage() {
  const [metaTags, setMetaTags] = useState<Array<{ name: string; content: string }>>([]);

  useEffect(() => {
    // Get all meta tags from the page
    const tags: Array<{ name: string; content: string }> = [];
    
    // Get meta tags with 'name' attribute
    document.querySelectorAll('meta[name]').forEach((meta) => {
      const element = meta as HTMLMetaElement;
      tags.push({
        name: element.getAttribute('name') || '',
        content: element.content
      });
    });

    // Get meta tags with 'property' attribute (Open Graph)
    document.querySelectorAll('meta[property]').forEach((meta) => {
      const element = meta as HTMLMetaElement;
      tags.push({
        name: element.getAttribute('property') || '',
        content: element.content
      });
    });

    setMetaTags(tags);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl mb-6 text-teal-900">SEO Debug Page</h1>
          
          <div className="mb-8">
            <h2 className="text-xl mb-4 text-teal-800">Current Meta Tags</h2>
            <div className="bg-gray-100 p-4 rounded overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-2 px-4">Name/Property</th>
                    <th className="text-left py-2 px-4">Content</th>
                  </tr>
                </thead>
                <tbody>
                  {metaTags.map((tag, index) => (
                    <tr 
                      key={index} 
                      className={`border-b border-gray-200 ${
                        tag.name.toLowerCase().includes('robot') ? 'bg-yellow-100 font-bold' : ''
                      }`}
                    >
                      <td className="py-2 px-4">{tag.name}</td>
                      <td className="py-2 px-4">{tag.content}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl mb-4 text-teal-800">Document Title</h2>
            <div className="bg-gray-100 p-4 rounded">
              <code>{document.title}</code>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl mb-4 text-teal-800">Canonical URL</h2>
            <div className="bg-gray-100 p-4 rounded">
              <code>{document.querySelector('link[rel="canonical"]')?.getAttribute('href') || 'Not set'}</code>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-8">
            <h3 className="font-bold text-yellow-800 mb-2">Check for "noindex"</h3>
            <p className="text-yellow-700">
              Robots meta tags are highlighted in yellow above. They should contain "index, follow" NOT "noindex".
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-4">
            <h3 className="font-bold text-blue-800 mb-2">Vercel Headers Check</h3>
            <p className="text-blue-700 mb-2">
              To check HTTP headers, visit:{' '}
              <a 
                href="https://www.redirect-checker.org/http-header-checker.php" 
                target="_blank" 
                rel="noopener noreferrer"
                className="underline"
              >
                HTTP Header Checker
              </a>
            </p>
            <p className="text-blue-700 text-sm">
              Enter your website URL to see if X-Robots-Tag header is being sent correctly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

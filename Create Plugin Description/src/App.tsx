import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Shield, Zap, Network, AlertTriangle, Database, Settings, Clock, Users } from 'lucide-react';
import virtualVisionsLogo from 'figma:asset/fe9e297630bc417000c77e24b885466e34c1a6fb.png';
import shulkerBoxImage from 'figma:asset/e7a8f19a202727c4550ca608137aa6426207b597.png';
import minecraftCharacter from 'figma:asset/720ae6629e612ac4ef3e2e2bf5c7be59226a6885.png';
import minecraftChests from 'figma:asset/c9dee7a0800bb367a944ad2f8caadb7b3c647d5e.png';
import adminIcon from 'figma:asset/dee9a79c051c3b1e23e2ce174f595a48079a6f19.png';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="relative border-b border-blue-800/30 bg-blue-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-xl blur-lg"></div>
              <ImageWithFallback 
                src={virtualVisionsLogo}
                alt="VirtualVisions Logo"
                className="relative w-16 h-16 rounded-xl border-2 border-blue-400/50 bg-slate-900/50 p-1"
              />
            </div>
            <div>
              <h1 className="text-3xl text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                VirtualVisions
              </h1>
              <p className="text-blue-300 text-lg">Professional Minecraft Solutions</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-400/20"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                  Latest Release v1.0.0
                </Badge>
                <h1 className="text-5xl text-white leading-tight">
                  DupeProtection
                </h1>
                <h2 className="text-2xl text-blue-300">
                  Advanced Anti-Duplication System
                </h2>
                <p className="text-lg text-blue-100 leading-relaxed">
                  Enterprise-grade duplicate detection for Minecraft servers. Powered by cryptographic fingerprinting, 
                  async processing, and intelligent monitoring to protect your server economy without compromising performance.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30 px-4 py-2">
                  <Zap className="w-4 h-4 mr-2" />
                  Sub-1ms Processing
                </Badge>
                <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2">
                  <Network className="w-4 h-4 mr-2" />
                  Cross-Proxy Support
                </Badge>
                <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 px-4 py-2">
                  <Shield className="w-4 h-4 mr-2" />
                  SHA-256 Security
                </Badge>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl p-8 backdrop-blur-sm border border-blue-500/20">
                <ImageWithFallback 
                  src={shulkerBoxImage}
                  alt="Minecraft Shulker Box with Secure Item Storage"
                  className="w-full h-64 object-contain rounded-xl bg-gray-800/50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent rounded-xl"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm">Secure your valuable items from duplication exploits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-white mb-4">Cutting-Edge Protection Technology</h2>
            <p className="text-xl text-blue-300 max-w-3xl mx-auto">
              Built for enterprise Minecraft networks with performance, security, and scalability at its core
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-blue-950/50 border-blue-800/30 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                  <Zap className="w-6 h-6 text-blue-400" />
                </div>
                <CardTitle className="text-white">Lightning Fast</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-blue-200 text-sm">Sub-1ms item registration with optimized SHA-256 fingerprinting and intelligent caching systems.</p>
                <ul className="text-blue-300 text-xs space-y-1">
                  <li>• Async processing off main thread</li>
                  <li>• LRU cache optimization</li>
                  <li>• Batched I/O operations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-purple-950/50 border-purple-800/30 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <CardTitle className="text-white">Cryptographic Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-purple-200 text-sm">Military-grade SHA-256 hashing ensures tamper-proof item identification across your entire network.</p>
                <ul className="text-purple-300 text-xs space-y-1">
                  <li>• Cryptographic fingerprinting</li>
                  <li>• Collision-resistant algorithms</li>
                  <li>• Secure audit trails</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-green-950/50 border-green-800/30 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                  <Network className="w-6 h-6 text-green-400" />
                </div>
                <CardTitle className="text-white">Network-Wide Coverage</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-green-200 text-sm">Redis-powered cross-proxy synchronization provides seamless protection across unlimited servers.</p>
                <ul className="text-green-300 text-xs space-y-1">
                  <li>• Real-time data synchronization</li>
                  <li>• Network-wide alerts</li>
                  <li>• Scalable architecture</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-amber-950/50 border-amber-800/30 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center mb-3">
                  <Settings className="w-6 h-6 text-amber-400" />
                </div>
                <CardTitle className="text-white">Professional Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-amber-200 text-sm">Comprehensive admin toolkit with advanced debugging, smart alerts, and granular permission controls.</p>
                <ul className="text-amber-300 text-xs space-y-1">
                  <li>• Debug mode with zero impact</li>
                  <li>• Smart tab completion</li>
                  <li>• Configurable alert thresholds</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl text-white mb-4">Enterprise Architecture</h2>
                <p className="text-xl text-blue-300 leading-relaxed">
                  Designed for high-traffic servers with mission-critical uptime requirements. 
                  Every component optimized for maximum throughput and minimal resource consumption.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-white">Performance</h3>
                      <p className="text-blue-300 text-sm">&lt;1% CPU Impact</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <Database className="w-4 h-4 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-white">Memory</h3>
                      <p className="text-green-300 text-sm">~2MB Base Usage</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white">Scalability</h3>
                      <p className="text-purple-300 text-sm">Unlimited Servers</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-white">Detection</h3>
                      <p className="text-amber-300 text-sm">Real-time Alerts</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl text-white">Key Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-slate-700 text-slate-300">Java 21</Badge>
                  <Badge className="bg-slate-700 text-slate-300">Paper API</Badge>
                  <Badge className="bg-slate-700 text-slate-300">Redis 6.0+</Badge>
                  <Badge className="bg-slate-700 text-slate-300">FastUtil Collections</Badge>
                  <Badge className="bg-slate-700 text-slate-300">SHA-256</Badge>
                  <Badge className="bg-slate-700 text-slate-300">Async I/O</Badge>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1642326343887-4a50e7f5514c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBibG9ja3MlMjBkaWFtb25kJTIwb3JlfGVufDF8fHx8MTc1OTEwMDgwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Minecraft Diamond Blocks - Valuable Server Assets"
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Minecraft Integration Showcase */}
      <section className="py-20 bg-gradient-to-r from-purple-950/50 to-blue-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-white mb-4">Built for Minecraft Servers</h2>
            <p className="text-xl text-blue-300 max-w-3xl mx-auto">
              Native integration with Minecraft's item system, designed specifically for server economies and item management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            <div className="relative group">
              <div className="bg-gradient-to-br from-amber-500/20 to-brown-600/20 rounded-xl p-6 h-48 flex items-center justify-center border border-amber-500/30">
                <ImageWithFallback 
                  src={minecraftChests}
                  alt="Minecraft Chest Inventory Protection"
                  className="w-full h-32 object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white mb-1">Inventory Protection</h3>
                <p className="text-amber-200 text-sm">Monitor chest interactions and item movements</p>
              </div>
            </div>
            
            <div className="relative group">
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-600/20 rounded-xl p-6 h-48 flex items-center justify-center border border-blue-500/30">
                <ImageWithFallback 
                  src={adminIcon}
                  alt="Admin Command Integration"
                  className="w-24 h-24 object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white mb-1">Command Integration</h3>
                <p className="text-blue-200 text-sm">Seamless admin commands and automation</p>
              </div>
            </div>
            
            <div className="relative group md:col-span-2 lg:col-span-1">
              <div className="bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-xl p-6 h-48 flex items-center justify-center border border-pink-500/30">
                <ImageWithFallback 
                  src={shulkerBoxImage}
                  alt="Secure Shulker Box Storage"
                  className="w-32 h-32 object-contain"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white mb-1">Shulker Security</h3>
                <p className="text-pink-200 text-sm">Advanced protection for portable storage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Features */}
      <section className="py-20 bg-blue-950/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-white mb-4">Professional Administration Suite</h2>
            <p className="text-xl text-blue-300 max-w-3xl mx-auto">
              Comprehensive toolset designed for server administrators who demand precision and control
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-blue-400" />
                  </div>
                  Real-time Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300">Advanced duplicate detection with configurable alert thresholds and smart filtering to reduce false positives.</p>
                <ul className="text-slate-400 text-sm space-y-2">
                  <li>• Instant duplicate alerts across network</li>
                  <li>• Configurable sensitivity settings</li>
                  <li>• Color-coded priority notifications</li>
                  <li>• Permission-based alert distribution</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Database className="w-5 h-5 text-green-400" />
                  </div>
                  Forensic Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300">Complete audit trail with item history tracking, action logging, and detailed forensic capabilities for investigation.</p>
                <ul className="text-slate-400 text-sm space-y-2">
                  <li>• Complete item lifecycle tracking</li>
                  <li>• Action history with timestamps</li>
                  <li>• Player activity correlation</li>
                  <li>• Export capabilities for analysis</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-purple-400" />
                  </div>
                  Debug & Testing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300">Zero-impact debug mode with comprehensive testing tools and performance monitoring for optimization.</p>
                <ul className="text-slate-400 text-sm space-y-2">
                  <li>• ItemID display with zero performance cost</li>
                  <li>• Comprehensive testing suite</li>
                  <li>• Performance metrics and analytics</li>
                  <li>• Smart tab completion system</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Installation & Support */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl text-white mb-4">Quick Installation</h2>
                <p className="text-xl text-blue-300">
                  Get started in minutes with our streamlined installation process and automatic configuration generation.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700/50">
                  <h3 className="text-white mb-3">System Requirements</h3>
                  <ul className="text-blue-300 space-y-2">
                    <li>• Minecraft Server 1.21.1+</li>
                    <li>• Paper (Spigot not supported)</li>
                    <li>• Java 21 or higher</li>
                    <li>• Minimum 1GB RAM available</li>
                    <li>• Redis 6.0+ (for network mode)</li>
                  </ul>
                </div>
                
                <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700/50">
                  <h3 className="text-white mb-3">Enterprise Support</h3>
                  <p className="text-slate-300 mb-4">
                    Professional deployments, custom modifications, and priority support available for enterprise clients.
                  </p>
                  <ul className="text-blue-300 space-y-2">
                    <li>• 24/7 Technical Support</li>
                    <li>• Custom Feature Development</li>
                    <li>• Performance Optimization</li>
                    <li>• Training & Consultation</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-xl p-8 backdrop-blur-sm border border-blue-500/20">
                <ImageWithFallback 
                  src={minecraftCharacter}
                  alt="Minecraft Server Protection"
                  className="w-full h-64 object-contain"
                />
              </div>
              
              <Card className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 border-blue-700/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Ready to Secure Your Server?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-blue-200">
                    Join thousands of server administrators who trust DupeProtection to maintain their economy integrity.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-green-400" />
                      <span className="text-green-300">MIT Licensed - Free for all use</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Network className="w-5 h-5 text-blue-400" />
                      <span className="text-blue-300">Open source on GitHub</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-purple-400" />
                      <span className="text-purple-300">Active community support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur-sm"></div>
                <ImageWithFallback 
                  src={virtualVisionsLogo}
                  alt="VirtualVisions Logo"
                  className="relative w-12 h-12 rounded-lg border border-blue-400/30"
                />
              </div>
              <div>
                <p className="text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  VirtualVisions
                </p>
                <p className="text-slate-400 text-sm">Professional Minecraft Solutions</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-400 text-sm">
                DupeProtection v1.0.0 | MIT License
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Enterprise-grade duplicate protection for modern Minecraft servers
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
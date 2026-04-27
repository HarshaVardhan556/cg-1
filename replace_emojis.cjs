/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const replacements = [
  {
    file: 'app/resources/community/page.tsx',
    imports: ['MessageSquare'],
    replaces: [
      { from: '💬 {d.replies}', to: '<MessageSquare size={12} className="inline mr-1" /> {d.replies}' }
    ]
  },
  {
    file: 'app/resources/events/page.tsx',
    imports: ['Play', 'Eye', 'ArrowUp'],
    replaces: [
      { from: '▶️', to: '<Play size={22} className="inline" fill="currentColor" />' },
      { from: '👁', to: '<Eye size={16} className="inline mr-1" />' },
      { from: '⬆ Next Up', to: '<ArrowUp size={12} className="inline mr-1" /> Next Up' }
    ]
  },
  {
    file: 'app/resources/support/page.tsx',
    imports: ['MessageCircle', 'Building2', 'Search'],
    replaces: [
      { from: 'icon: "💬"', to: 'icon: <MessageCircle size={24} />' },
      { from: 'icon: "🏢"', to: 'icon: <Building2 size={24} />' },
      { from: '>🔍<', to: '><Search size={18} color="rgba(255,255,255,0.3)" /><' }
    ]
  },
  {
    file: 'app/solutions/ecommerce/page.tsx',
    imports: ['Sunrise', 'Flame', 'Target', 'Link as LinkIcon', 'BarChart3'],
    replaces: [
      { from: 'icon: "🌅"', to: 'icon: <Sunrise size={16} />' },
      { from: 'icon: "🔥"', to: 'icon: <Flame size={16} />' },
      { from: 'icon: "🎯"', to: 'icon: <Target size={24} />' },
      { from: 'icon: "🔗"', to: 'icon: <LinkIcon size={24} />' },
      { from: 'icon: "📊"', to: 'icon: <BarChart3 size={24} />' },
      { from: '🎯 40%', to: '<Target size={20} className="inline mr-2" /> 40%' }
    ]
  },
  {
    file: 'app/solutions/edtech/page.tsx',
    imports: ['AlertTriangle', 'TrendingUp', 'Lock'],
    replaces: [
      { from: 'label: "⚠ Fatigue Drop"', to: 'label: <><AlertTriangle size={12} className="inline mr-1"/> Fatigue Drop</>' },
      { from: 'icon: "📈"', to: 'icon: <TrendingUp size={24} />' },
      { from: 'icon: "🔒"', to: 'icon: <Lock size={24} />' },
      { from: '⚠ Attention drop', to: '<AlertTriangle size={16} className="inline mr-2 text-amber-400" /> Attention drop' }
    ]
  },
  {
    file: 'app/solutions/enterprise/page.tsx',
    imports: ['ShieldAlert', 'Globe', 'Users'],
    replaces: [
      { from: 'icon: "🛡️"', to: 'icon: <ShieldAlert size={24} />' },
      { from: 'icon: "🌐"', to: 'icon: <Globe size={24} />' },
      { from: 'icon: "👥"', to: 'icon: <Users size={24} />' }
    ]
  },
  {
    file: 'app/solutions/fintech/page.tsx',
    imports: ['BarChart3', 'Scale', 'Bot', 'TrendingUp'],
    replaces: [
      { from: 'icon: "📊"', to: 'icon: <BarChart3 size={24} />' },
      { from: 'icon: "⚖️"', to: 'icon: <Scale size={24} />' },
      { from: 'icon: "🤖"', to: 'icon: <Bot size={24} />' },
      { from: 'icon: "📈"', to: 'icon: <TrendingUp size={24} />' }
    ]
  },
  {
    file: 'app/solutions/gaming/page.tsx',
    imports: ['Gamepad2', 'Trophy', 'Bell'],
    replaces: [
      { from: 'icon: "🎮"', to: 'icon: <Gamepad2 size={24} />' },
      { from: 'icon: "🏆"', to: 'icon: <Trophy size={24} />' },
      { from: 'icon: "🔔"', to: 'icon: <Bell size={24} />' }
    ]
  },
  {
    file: 'app/solutions/healthcare/page.tsx',
    imports: ['Search', 'Handshake', 'ClipboardList', 'RefreshCw', 'Calendar', 'Lock', 'AlertTriangle'],
    replaces: [
      { from: 'icon: "🔍"', to: 'icon: <Search size={24} />' },
      { from: 'icon: "🤝"', to: 'icon: <Handshake size={24} />' },
      { from: 'icon: "📋"', to: 'icon: <ClipboardList size={24} />' },
      { from: 'icon: "🔄"', to: 'icon: <RefreshCw size={24} />' },
      { from: 'icon: "📅"', to: 'icon: <Calendar size={24} />' },
      { from: 'icon: "🔒"', to: 'icon: <Lock size={24} />' },
      { from: 'icon: "⚠️"', to: 'icon: <AlertTriangle size={24} />' }
    ]
  },
  {
    file: 'app/solutions/social/page.tsx',
    imports: ['Waves', 'Repeat', 'Siren'],
    replaces: [
      { from: 'icon: "🌊"', to: 'icon: <Waves size={24} />' },
      { from: 'icon: "🔁"', to: 'icon: <Repeat size={24} />' },
      { from: 'icon: "🚨"', to: 'icon: <Siren size={24} />' }
    ]
  },
  {
    file: 'app/solutions/startups/page.tsx',
    imports: ['Rocket', 'Zap', 'Target', 'Banknote', 'BarChart3'],
    replaces: [
      { from: 'icon: "🚀"', to: 'icon: <Rocket size={24} />' },
      { from: 'icon: "⚡"', to: 'icon: <Zap size={24} />' },
      { from: 'icon: "🎯"', to: 'icon: <Target size={24} />' },
      { from: 'icon: "💸"', to: 'icon: <Banknote size={24} />' },
      { from: 'icon: "📊"', to: 'icon: <BarChart3 size={24} />' }
    ]
  }
];

for (const rep of replacements) {
  try {
    const fullPath = path.join(process.cwd(), rep.file);
    if (!fs.existsSync(fullPath)) {
       console.log('Skipping', rep.file, '- not found');
       continue;
    }
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Add import statement if there are imports
    if (rep.imports && rep.imports.length > 0) {
      if (!content.includes('lucide-react')) {
        const importStr = `import { ${rep.imports.join(', ')} } from 'lucide-react';\n`;
        // insert after "use client"; or at top
        if (content.includes('"use client";')) {
          content = content.replace('"use client";', '"use client";\n' + importStr);
        } else {
          content = importStr + content;
        }
      } else {
        // already has lucide-react import, append to it
        const match = content.match(/import\s+{([^}]+)}\s+from\s+['"]lucide-react['"]/);
        if (match) {
          const existingImports = match[1].split(',').map(s => s.trim());
          const newImports = rep.imports.filter(i => !existingImports.includes(i));
          if (newImports.length > 0) {
             const updatedImport = `import { ${existingImports.join(', ')}, ${newImports.join(', ')} } from 'lucide-react'`;
             content = content.replace(match[0], updatedImport);
          }
        }
      }
    }
    
    // Do replacements
    for (const r of rep.replaces) {
      content = content.split(r.from).join(r.to);
    }
    
    fs.writeFileSync(fullPath, content);
    console.log('Fixed', rep.file);
  } catch(e) {
    console.error('Failed', rep.file, e.message);
  }
}

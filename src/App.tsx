/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, GitBranch, Globe } from 'lucide-react';
import { roots, levels, researchData, type RootItem } from './data/systemData';

export default function App() {
  const [selectedRoot, setSelectedRoot] = useState<RootItem>(roots[0]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-6 md:p-12 selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20">
            <Globe className="w-4 h-4" />
            <span>Sistema Ontológico-Epistémico</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
            El Árbol del Conocimiento
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Una arquitectura para organizar la experiencia humana desde sus bases biológicas hasta las abstracciones civilizatorias, evitando la fragmentación y el eurocentrismo.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar - Roots */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 space-y-6"
          >
            <div>
              <h2 className="text-sm font-semibold tracking-widest text-slate-500 uppercase mb-4 flex items-center">
                <GitBranch className="w-4 h-4 mr-2" />
                Las 9 Raíces
              </h2>
              <div className="space-y-2">
                {roots.map((root) => {
                  const Icon = root.icon;
                  const isSelected = selectedRoot.id === root.id;
                  return (
                    <button
                      key={root.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedRoot(root)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-4 transition-all duration-200 ${
                        isSelected 
                          ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300' 
                          : 'hover:bg-slate-900 border border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-500/20' : 'bg-slate-800'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium">{root.name}</div>
                        <div className="text-xs opacity-70">{root.function}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Main Content Area */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={selectedRoot.id}
            transition={{ duration: 0.3 }}
            className="lg:col-span-8 space-y-8"
          >
            {/* Root Detail Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none" aria-hidden="true">
                <selectedRoot.icon className="w-64 h-64" aria-hidden="true" />
              </div>
              
              <div className="relative z-10 space-y-8">
                <div>
                  <div className="inline-flex items-center space-x-2 text-indigo-400 mb-4">
                    <selectedRoot.icon className="w-5 h-5" />
                    <span className="font-medium tracking-wide uppercase text-sm">Raíz de la Experiencia</span>
                  </div>
                  <h2 className="text-4xl font-semibold text-white mb-2">{selectedRoot.name}</h2>
                  <p className="text-2xl text-slate-400 font-light">{selectedRoot.function}</p>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-lg text-slate-300 leading-relaxed">
                    {selectedRoot.description}
                  </p>
                </div>

                <div className="pt-8 border-t border-slate-800">
                  <h3 className="text-sm font-semibold tracking-widest text-slate-500 uppercase mb-4">
                    Consecuencias Institucionales (Nivel 4)
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedRoot.consequence.split(', ').map(item => (
                      <span key={item} className="px-4 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-sm font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Levels Map */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {levels.map((level) => (
                <div key={level.level} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                  <div className="text-xs font-mono text-indigo-400 mb-2">NIVEL {level.level}</div>
                  <div className="font-medium text-white mb-1">{level.title}</div>
                  <div className="text-sm text-slate-400">{level.desc}</div>
                </div>
              ))}
            </div>

            {/* Research Matrix */}
            <div className="pt-8">
              <div className="flex items-center space-x-2 mb-6">
                <Activity className="w-5 h-5 text-indigo-400" />
                <h3 className="text-xl font-semibold text-white tracking-tight">
                  Matriz de Investigación Profunda
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {researchData[selectedRoot.id]?.map((entry) => (
                  <div key={`${selectedRoot.id}-${entry.category}-${entry.title}`} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
                    <div className="text-xs font-mono tracking-wider text-indigo-400 mb-2 uppercase">{entry.category}</div>
                    <div className="font-medium text-white mb-2">{entry.title}</div>
                    <div className="text-sm text-slate-400 leading-relaxed">{entry.content}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

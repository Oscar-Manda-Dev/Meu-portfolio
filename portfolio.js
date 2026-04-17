  // Dados dos projetos
        const projetosData = [
            { nome: "Hamburgaria Tio Vini", desc: "SPA moderno de encomenda de hamburguer para meu Tio na província de Benguela", tech: "", icon: "shopping_cart" },
            { nome: "Kikolo app", desc: "Aplicativo quase terminado para revenda de produtos em segunda mão e aluguer de itens como casas e carros para a população angolana", tech:"", icon: "view_in_ar" },
            { nome: "SADT", desc: "Aplicativo multiplataforma de gestão de notas de alunos offline para alunos do Instituto Médio Técnico Texa", tech: "", icon: "task_alt" },
            { nome: "Site institucional AfriGroup", desc: "Site completo para empresa de consultoria financeira e de direito, Afrigroup", tech: "", icon: "account_balance" }
        ];

        // Renderizar projetos no grid principal e no modal
        function renderProjetos() {
            const grid = document.getElementById('projetosGrid');
            if(grid) {
                grid.innerHTML = projetosData.map(proj => `
                    <div class="project-card rounded-2xl p-6 cursor-pointer hover:shadow-2xl transition-all" onclick="openModalWithProjects()">
                        <div class="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-5"><span class="material-symbols-outlined text-primary text-3xl">${proj.icon}</span></div>
                        <h4 class="text-xl font-bold mb-2">${proj.nome}</h4>
                        <p class="text-slate-400 text-sm mb-3">${proj.desc.substring(0,70)}...</p>
                        <div class="flex flex-wrap gap-2 mt-3"><span class="text-xs bg-primary/10 px-2 py-1 rounded-full">${proj.tech.split(',')[0]}</span></div>
                    </div>
                `).join('');
            }
        }

        function openModalWithProjects() {
            const modal = document.getElementById('projetosModal');
            const modalList = document.getElementById('modalProjetosList');
            if(modalList) {
                modalList.innerHTML = projetosData.map(proj => `
                    <div class="glass-card rounded-xl p-5 hover:scale-[1.02] transition">
                        <span class="material-symbols-outlined text-primary text-3xl">${proj.icon}</span>
                        <h4 class="text-lg font-bold mt-3">${proj.nome}</h4>
                        <p class="text-slate-400 text-sm mt-2">${proj.desc}</p>
                        <p class="text-xs text-primary mt-3 font-mono">${proj.tech}</p>
                    </div>
                `).join('');
            }
            modal.style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('projetosModal').style.display = 'none';
            document.getElementById('contactModal').style.display = 'none';
        }

        // Função para Download do Portfolio em PDF ou DOCX
        async function downloadPortfolio(format) {
            // Criar conteúdo HTML para o portfólio
            const content = `
                <html>
                <head><meta charset="UTF-8"><title>Portfolio_Oscar_Manda</title>
                <style>
                    body { font-family: 'Inter', Arial, sans-serif; margin: 40px; line-height: 1.6; color: #1e293b; }
                    h1 { color: #2563eb; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
                    h2 { color: #334155; margin-top: 30px; }
                    .section { margin-bottom: 30px; }
                    .skill { display: inline-block; background: #e2e8f0; padding: 5px 12px; border-radius: 20px; margin: 5px; font-size: 14px; }
                    .project { background: #f8fafc; padding: 15px; border-radius: 12px; margin-bottom: 15px; }
                </style>
                </head>
                <body>
                <h1>Óscar Manda - Portfólio Frontend</h1>
                <p>Email: oscarmanda185@gmail.com | 1.5+ anos de experiência</p>
                <div class="section"><h2>📌 Sobre Mim</h2><p>Desenvolvedor Frontend apaixonado por criar interfaces elegantes e performáticas. Especialista em HTML5, CSS3, JavaScript moderno e frameworks em evolução.</p></div>
                <div class="section"><h2>🛠️ Tecnologias</h2><div>${['HTML5','CSS3/Tailwind','JavaScript ES6+','React (em estudo)','NodeJS (básico)'].map(t => `<span class="skill">${t}</span>`).join('')}</div></div>
                <div class="section"><h2>🚀 Projetos Recentes</h2>${projetosData.map(p => `<div class="project"><strong>${p.nome}</strong><br/>${p.desc}<br/><small>Tech: ${p.tech}</small></div>`).join('')}</div>
                <div class="section"><h2>🎓 Formação</h2><ul><li>HCIA DataCom - Huawei Academy</li><li>Web Programming - 42Luanda</li><li>CS50x Harvard - EDX</li><li>Frontend Immersion - Alura</li></ul></div>
                <p style="margin-top: 40px; text-align: center; color: #64748b;">Portfólio gerado automaticamente - ${new Date().toLocaleDateString()}</p>
                </body>
                </html>
            `;

            if(format === 'pdf') {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF('p', 'mm', 'a4');
                const htmlContent = content;
                await doc.html(htmlContent, {
                    callback: function(doc) {
                        doc.save('portfolio_oscar_manda.pdf');
                    },
                    x: 10,
                    y: 10,
                    width: 190,
                    windowWidth: 800
                });
            } else if(format === 'docx') {
                // Usar html-docx-js
                const converted = await htmlDocx.asBlob(content);
                const link = document.createElement('a');
                link.href = URL.createObjectURL(converted);
                link.download = 'portfolio_oscar_manda.docx';
                link.click();
                URL.revokeObjectURL(link.href);
            }
        }

        // Renderizar formação
        function renderFormacao() {
            const formacoes = [
                { titulo: "HCIA DataCom", instituicao: "Huawei Academy", desc: "Atualmente, estou em fase de conclusão do curso HCIA Datacom, realizado presencialmente no parque tecnológico da Huawei, localizado no Talatona. Durante a formação, tenho vindo a desenvolver conhecimentos sólidos em redes de computadores, incluindo fundamentos de routing e switching, configuração de equipamentos, protocolos de comunicação, endereçamento IP e resolução de problemas em redes. Esta experiência prática tem reforçado não apenas a minha base técnica, mas também a minha capacidade de implementar e gerir infraestruturas de rede em cenários reais." },
                { titulo: "HCIP Datacom (Advanced Routing and Switching Technology Training)", instituicao: "Huawei Academy", desc: "Formação avançada focada em tecnologias de redes de dados, com ênfase em roteamento e comutação (Routing & Switching). O curso proporcionou conhecimentos aprofundados sobre a construção, configuração e otimização de infraestruturas de rede de alto desempenho, alinhadas com padrões profissionais do mercado." },
                { titulo: "Programação Web", instituicao: "42Luanda", desc: "Formação intensiva, concluída com êxito, em programação web focada em tecnologias do ambiente front e boas práticas de código. A mesma terá duração de 1 semana com a possibilidade de integrar futuramente, como cadete ou estudante permanente, â 42luanda, a maior escola de programação do mundo, a primeira na África subsariana, localizada no ISPTEC em Luanda." },
                { titulo: "Programação Frontend", instituicao: "Alura Academy", desc: "Imersão concluida de 1 mês com realce à tecnologias como Html,Css, Boostrap, e Js, no período de Janeiro-Fevereiro de 2025 de forma online por uma das maiores academias de tecnologias do Brasil." },
                { titulo: "Ciência da Computação", instituicao: "CS50x Harvard", desc: "Concluí a formação em Ciência da Computação através do curso CS50x, oferecido pela Harvard University, no período de agosto a dezembro de 2023. Durante o curso, desenvolvi uma base sólida em programação utilizando principalmente a linguagem C, além de adquirir conhecimentos em algoritmos,    estruturas de dados, pensamento computacional e resolução de problemas. A formação online também abrangeu conceitos fundamentais como memória, compilação, abstração e boas práticas de desenvolvimento,  proporcionando uma compreensão aprofundada de como funcionam os sistemas computacionais e    preparando-me para enfrentar desafios reais na área da tecnologia." },
                { titulo: "Inglês Técnico", instituicao: "Jovika Academy", desc: "Formação em lingua inglesa,online, do inciante ao avançado promovido pela startup angolana Jovika, como parte das suas iniciativas de responsabilidade social voltadas à formação e capacitação de jovens. A formação será realizada inteiramente via whatsapp, a bolsa de concedida me permitirá desenvolver competências completas de comunicação em inglês, incluindo vocabulário, compreensão oral e escrita, criando uma base sólida para o meu crescimento académico e profissional em um contexto cada vez mais global." }
            ];
            const container = document.getElementById('formacaoGrid');
            if(container) {
                container.innerHTML = formacoes.map(f => `
                    <div class="glass-card p-8 rounded-2xl hover:scale-[1.02] transition-all">
                        <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5"><span class="material-symbols-outlined text-primary">school</span></div>
                        <h5 class="text-xl font-bold mb-2">${f.titulo}</h5>
                        <p class="text-sm text-primary mb-3 font-bold">${f.instituicao}</p>
                        <p class="text-sm text-slate-400">${f.desc}</p>
                    </div>
                `).join('');
            }
        }

        // Event Listeners
        document.addEventListener('DOMContentLoaded', () => {
            renderProjetos();
            renderFormacao();

            // Botão ver projetos
            const verProjetos = document.getElementById('verProjetosBtn');
            if(verProjetos) verProjetos.addEventListener('click', openModalWithProjects);

            // Botão download CV com opções
            const downloadBtn = document.getElementById('downloadCVBtn');
            if(downloadBtn) {
                downloadBtn.addEventListener('click', (e) => {
                    // Criar um mini menu flutuante para escolher PDF ou DOCX
                    const overlay = document.createElement('div');
                    overlay.className = 'fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm';
                    overlay.innerHTML = `
                        <div class="glass-card rounded-2xl p-8 max-w-sm w-full mx-4 text-center animate-fadeIn">
                            <h3 class="text-xl font-bold mb-4">Baixar Portfólio</h3>
                            <p class="text-slate-400 mb-6">Escolha o formato:</p>
                            <div class="flex gap-4 justify-center">
                                <button id="pdfOption" class="btn-primary px-6 py-2 rounded-full font-bold text-sm">PDF</button>
                                <button id="docxOption" class="glass-card px-6 py-2 rounded-full font-bold text-sm border border-primary/50">DOCX</button>
                            </div>
                            <button id="closeDownloadOverlay" class="mt-6 text-slate-400 text-sm underline">Cancelar</button>
                        </div>
                    `;
                    document.body.appendChild(overlay);
                    document.getElementById('pdfOption')?.addEventListener('click', () => { downloadPortfolio('pdf'); overlay.remove(); });
                    document.getElementById('docxOption')?.addEventListener('click', () => { downloadPortfolio('docx'); overlay.remove(); });
                    document.getElementById('closeDownloadOverlay')?.addEventListener('click', () => overlay.remove());
                });
            }

            // Modais
            document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
            document.getElementById('projetosModal')?.addEventListener('click', (e) => { if(e.target === document.getElementById('projetosModal')) closeModal(); });
            document.getElementById('openContactBtn')?.addEventListener('click', () => document.getElementById('contactModal').style.display = 'flex');
            document.getElementById('closeContactModal')?.addEventListener('click', closeModal);
            document.getElementById('contactModal')?.addEventListener('click', (e) => { if(e.target === document.getElementById('contactModal')) closeModal(); });
        });
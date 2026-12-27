(function () {
  'use strict';
  var STORE_KEY = 'growthpath_guidance_profile_v2';
  var rootId = 'fundingGuidanceScreen';
  var fieldDefs = [
    {id:'gp_stage',label:'Which best describes this business?',type:'select',options:[['idea','I have an idea and have not launched'],['prelaunch','I am preparing to launch'],['under12','Operating for less than 12 months'],['12to24','Operating for 12–24 months'],['2to3','Operating for 2–3 years'],['over3','Operating for more than 3 years'],['newindustry','Existing business entering a new industry']]},
    {id:'gp_province',label:'Province or territory',type:'select',options:[['','Choose province'],['AB','Alberta'],['BC','British Columbia'],['MB','Manitoba'],['NB','New Brunswick'],['NL','Newfoundland and Labrador'],['NS','Nova Scotia'],['NT','Northwest Territories'],['NU','Nunavut'],['ON','Ontario'],['PE','Prince Edward Island'],['QC','Quebec'],['SK','Saskatchewan'],['YT','Yukon']]},
    {id:'gp_years',label:'How long has the business operated in total? (years)',type:'number',min:0,max:100,step:0.25,placeholder:'e.g. 3'},
    {id:'gp_currentIndustry',label:'Current industry (if different from the selected funding industry)',type:'text',placeholder:'e.g. retail, transportation, consulting'},
    {id:'gp_industryMonths',label:'How long has it operated in the industry you selected?',type:'number',min:0,max:600,step:1,placeholder:'Months'},
    {id:'gp_ownerAge',label:'Owner age range',type:'select',options:[['','Choose age range'],['under18','Under 18'],['18to39','18–39'],['40plus','40 or older'],['prefernot','Prefer not to say']]},
    {id:'gp_residency',label:'Founder / controlling owner status (for relevant startup programs)',type:'select',options:[['','Choose status'],['citizen','Canadian citizen'],['pr','Permanent resident'],['other','Other status'],['prefernot','Prefer not to say']]},
    {id:'gp_experience',label:'Relevant experience in the business or target industry',type:'select',options:[['','Choose'],['yes','Yes'],['some','Some training or related experience'],['no','No'],['unknown','Not sure']]},
    {id:'gp_fulltime',label:'Will the business create full-time sustainable work for the applicant?',type:'select',options:[['','Choose'],['yes','Yes'],['no','No'],['unsure','Not sure']]},
    {id:'gp_contractor',label:'Are you applying as an agent or contractor for an existing business?',type:'select',options:[['','Choose'],['yes','Yes'],['no','No'],['unsure','Not sure']]},
    {id:'gp_plan',label:'Business plan and 24-month cash-flow forecast',type:'select',options:[['','Choose'],['both','Both are ready'],['plan','Business plan only'],['cashflow','Cash-flow forecast only'],['no','Neither is ready'],['working','In progress']]},
    {id:'gp_registered',label:'Is the business registered / active in Canada?',type:'select',options:[['','Choose'],['yes','Yes'],['no','No / not yet'],['unsure','Not sure']]},
    {id:'gp_profit',label:'Current financial position',type:'select',options:[['','Choose'],['profit','Currently profitable'],['break_even','Breaking even'],['loss','Currently operating at a loss'],['prelaunch','Not launched yet'],['unknown','Not sure']]},
    {id:'gp_debt',label:'Approximate outstanding business debt ($)',type:'number',min:0,max:100000000,step:500,placeholder:'Include loans and business credit balances'},
    {id:'gp_monthlyDebt',label:'Total monthly payments on existing business debt ($)',type:'number',min:0,max:10000000,step:50,placeholder:'Monthly payments'},
    {id:'gp_cash',label:'Cash available each month after operating costs and existing debt ($)',type:'number',min:0,max:10000000,step:50,placeholder:'Use a conservative estimate'},
    {id:'gp_receivables',label:'Unpaid customer invoices / receivables ($)',type:'number',min:0,max:100000000,step:500,placeholder:'Optional'},
    {id:'gp_contracts',label:'Do you have signed contracts, purchase orders or confirmed sales?',type:'select',options:[['','Choose'],['yes','Yes'],['some','Some / pending'],['no','No'],['na','Not applicable']]},
    {id:'gp_contribution',label:'How much can the owner/business contribute to this project? ($)',type:'number',min:0,max:100000000,step:500,placeholder:'Optional'},
    {id:'gp_collateral',label:'Would you consider offering business assets as collateral?',type:'select',options:[['','Choose'],['yes','Yes'],['no','No'],['depends','Depends on the terms'],['unknown','Need more information']]},
    {id:'gp_guarantee',label:'Would the owner consider a personal guarantee if required?',type:'select',options:[['','Choose'],['yes','Yes'],['no','No'],['depends','Depends on the terms'],['unknown','Need more information']]},
    {id:'gp_useDetail',label:'What exactly will the funding pay for?',type:'textarea',placeholder:'e.g. $20,000 materials, $15,000 payroll, $15,000 equipment'},
    {id:'gp_docs',label:'Which documents are already available?',type:'multi',options:[['statements','Financial statements'],['tax','Business tax returns / notices'],['bank','Business bank statements'],['quotes','Supplier or equipment quotes'],['contracts','Signed contracts / purchase orders'],['lease','Lease / property documents'],['forecast','Cash-flow forecast'],['registration','Business registration documents']]}
  ];
  var meta = {
    'futurpreneur': {kind:'startup',stages:['idea','prelaunch','under12','12to24'],requires:['age','residency','experience','plan'],urlLabel:'Futurpreneur eligibility'},
    'csbfp': {kind:'public',stages:['idea','prelaunch','under12','12to24','2to3','over3','newindustry'],uses:['equipment','vehicle','leasehold','renovation','working capital','operating','software','intangible'],urlLabel:'CSBFP eligibility and eligible uses'},
    'bdc-small-loan-100k': {kind:'lender',minRevenue:100000,minCredit:600,profit:true,minMonths:24,stages:['12to24','2to3','over3','newindustry']},
    'bdc-small-loan-350k': {kind:'lender',minRevenue:250000,minCredit:600,profit:true,minMonths:24,stages:['2to3','over3','newindustry']},
    'journey-capital-loan': {kind:'private',verify:true},
    'driven-business-loan': {kind:'private',verify:true},
    'merchant-growth-loan': {kind:'private',verify:true},
    'construction-equipment': {kind:'asset',uses:['equipment','vehicle','truck','trailer','tool','machinery']},
    'truck-asset-finance': {kind:'asset',uses:['equipment','vehicle','truck','trailer','fleet']},
    'restaurant-equipment': {kind:'asset',uses:['equipment','kitchen','refrigeration','fitout']},
    'salon-equipment': {kind:'asset',uses:['equipment','station','chair']},
    'retail-fixtures': {kind:'asset',uses:['equipment','fixture','pos','store']},
    'online-tech': {kind:'asset',uses:['software','technology','computer','equipment']},
    'services-equipment': {kind:'asset',uses:['equipment','technology','tool']},
    'apprenticeship-service': {kind:'public',uses:['apprentice','hire','training','wage'],verify:true},
    'ajctc': {kind:'public',uses:['apprentice','hire','training','wage'],verify:true}
  };
  var labels = {idea:'Idea stage',prelaunch:'Preparing to launch',under12:'Operating under 12 months', '12to24':'Operating 12–24 months', '2to3':'Operating 2–3 years',over3:'Operating over 3 years',newindustry:'Existing business entering a new industry'};
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function money(n){return '$'+Math.round(Number(n)||0).toLocaleString('en-CA');}
  function val(id){var e=document.getElementById(id);return e?e.value:'';}
  function num(id){var n=Number(val(id));return Number.isFinite(n)&&n>=0?n:0;}
  function read(){try{return JSON.parse(sessionStorage.getItem(STORE_KEY)||'{}');}catch(e){return {};}}
  function write(){var data={};fieldDefs.forEach(function(f){var e=document.getElementById(f.id);if(!e)return;if(f.type==='multi'){data[f.id]=Array.from(e.querySelectorAll('input:checked')).map(function(x){return x.value;});}else data[f.id]=e.value;});try{sessionStorage.setItem(STORE_KEY,JSON.stringify(data));}catch(e){}}
  function optionsHtml(opts){return opts.map(function(o){return '<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>';}).join('');}
  function fieldHtml(f){var html='<div class="gp-field '+(f.type==='textarea'?'gp-wide':'')+'"><label for="'+f.id+'">'+esc(f.label)+'</label>';
    if(f.type==='select')html+='<select id="'+f.id+'">'+optionsHtml(f.options)+'</select>';
    else if(f.type==='textarea')html+='<textarea id="'+f.id+'" rows="2" placeholder="'+esc(f.placeholder||'')+'"></textarea>';
    else if(f.type==='multi')html+='<div id="'+f.id+'" class="gp-checks">'+f.options.map(function(o){return '<label><input type="checkbox" value="'+esc(o[0])+'"> '+esc(o[1])+'</label>';}).join('')+'</div>';
    else html+='<input id="'+f.id+'" type="'+f.type+'" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" placeholder="'+esc(f.placeholder||'')+'">';
    return html+'</div>';}
  function mount(){
    var feature=document.querySelector('#'+rootId+' .funding-action-feature');if(!feature||document.getElementById('gp-screening-profile'))return;
    var style=document.createElement('style');style.textContent='.gp-profile{margin:16px 0;padding:16px;border:1px solid #5c79a6;border-radius:15px;background:rgba(4,15,36,.55)}.gp-profile h4{margin:0 0 6px;color:#ffe27b;font-size:1.05rem}.gp-profile p{color:#cbd9f4;font-size:.82rem;line-height:1.5}.gp-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.gp-field{min-width:0;padding:10px;border:1px solid #53698f;border-radius:10px;background:#172846}.gp-field label{display:block;font-size:.78rem;font-weight:700;color:#e4edff;margin-bottom:6px}.gp-field input,.gp-field select,.gp-field textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #64799e;border-radius:8px;background:#0e1b34;color:#fff;font:inherit;font-size:.88rem}.gp-field textarea{resize:vertical}.gp-wide{grid-column:1/-1}.gp-checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.gp-checks label{font-weight:400;display:flex;gap:6px;align-items:flex-start}.gp-checks input{width:auto;margin:2px 0}.gp-report-group{margin:16px 0}.gp-report-card{padding:14px;margin:10px 0;border:1px solid #53698f;border-radius:12px;background:#142744}.gp-report-card h4{margin:5px 0;color:#fff}.gp-report-status{display:inline-block;padding:5px 9px;border-radius:99px;background:#354967;color:#eaf2ff;font-size:.68rem;font-weight:800}.gp-report-status.good{background:#145b50;color:#aaffdf}.gp-report-status.warn{background:#654a1e;color:#ffe5a3}.gp-report-status.bad{background:#652f36;color:#ffd5d9}.gp-report-card p,.gp-report-card li{font-size:.8rem;line-height:1.5;color:#d5e1f6}.gp-report-card ul{padding-left:18px}.gp-report-card a{display:inline-block;margin-top:7px}.gp-next-list li{margin:7px 0}.gp-muted{color:#aebfdf!important;font-size:.72rem!important}.gp-alert{padding:11px;border-radius:10px;background:#3e3421;border:1px solid #c79d52;color:#ffe7ae;font-size:.8rem;line-height:1.5;margin:10px 0}@media(max-width:560px){.gp-fields{grid-template-columns:1fr}.gp-wide{grid-column:auto}.gp-checks{grid-template-columns:1fr}}';
    document.head.appendChild(style);
    var panel=document.createElement('section');panel.id='gp-screening-profile';panel.className='gp-profile';
    panel.innerHTML='<h4>Business-stage and funding-fit details</h4><p>These extra details help separate startup funding from established-business financing and make the report more useful. Only answer what you know. This browser-only screening form does not send these answers to a server or an AI service; it is held in this browser tab session and cleared when the tab session ends.</p><div class="gp-fields">'+fieldDefs.map(fieldHtml).join('')+'</div><p class="gp-muted">Do not enter a Social Insurance Number, account number, password or other sensitive identifier.</p>';
    var button=feature.querySelector('[data-build-funding-report]');feature.insertBefore(panel,button);
    var saved=read();fieldDefs.forEach(function(f){var e=document.getElementById(f.id);if(!e||saved[f.id]===undefined)return;if(f.type==='multi'){e.querySelectorAll('input').forEach(function(c){c.checked=saved[f.id].indexOf(c.value)>=0;});}else e.value=saved[f.id];});
    panel.addEventListener('change',write);panel.addEventListener('input',write);
  }
  function termsForPurpose(purpose,detail){var text=(String(purpose||'')+' '+String(detail||'')).toLowerCase(),terms=[];[['equipment',['equipment','vehicle','truck','trailer','tool','machinery','computer','software','asset','chair','station','kitchen','refrigeration']],['working',['working capital','cash flow','operating','payroll','inventory','line of credit','bills','materials','fuel','wages']],['materials',['materials','inventory','stock','supplies','purchase order']],['hire',['hire','staff','employee','apprentice','payroll','wage','training']],['expand',['leasehold','renovation','expansion','location','fit-out','construction']],['startup',['startup','start','launch','franchise']]].forEach(function(group){if(text.indexOf(group[0])>=0)terms=terms.concat(group[1]);});if(!terms.length)terms=[];return terms;}
  function getProfile(){return {stage:val('gp_stage'),province:val('gp_province'),years:num('gp_years'),currentIndustry:val('gp_currentIndustry'),industryMonths:num('gp_industryMonths'),age:val('gp_ownerAge'),residency:val('gp_residency'),experience:val('gp_experience'),fulltime:val('gp_fulltime'),contractor:val('gp_contractor'),plan:val('gp_plan'),registered:val('gp_registered'),profit:val('gp_profit'),debt:num('gp_debt'),monthlyDebt:num('gp_monthlyDebt'),cash:num('gp_cash'),receivables:num('gp_receivables'),contracts:val('gp_contracts'),contribution:num('gp_contribution'),collateral:val('gp_collateral'),guarantee:val('gp_guarantee'),detail:val('gp_useDetail'),docs:(function(){var e=document.querySelector('#gp_docs');return e?Array.from(e.querySelectorAll('input:checked')).map(function(x){return x.value;}):[];})()};}
  function routeAssessment(p,profile,ctx){
    var m=meta[p.id]||{},missing=[],failed=[],notes=[],fit='needs';
    var stage=profile.stage,actualRevenue=ctx.lastYear||0,ageOK=profile.age==='18to39',resOK=profile.residency==='citizen'||profile.residency==='pr';
    if(p.type==='tip')return null;
    if(m.kind==='startup'){
      if(stage&&['idea','prelaunch','under12','12to24'].indexOf(stage)<0)return null;
      if(!profile.province)missing.push('business province / territory');
      if(!profile.age||profile.age==='prefernot')missing.push('owner age range');
      else if(!ageOK)failed.push('Futurpreneur Core Startup requires the applicant to be 18–39.');
      if(!profile.residency)missing.push('Canadian citizen or permanent-resident status');
      else if(!resOK)failed.push('Futurpreneur Core Startup requires Canadian citizenship or permanent residence.');
      if(!profile.experience)missing.push('relevant training or experience');
      else if(profile.experience==='no')failed.push('The program requires relevant training or experience.');
      if(!profile.plan)missing.push('business plan and 24-month cash-flow status');
      else if(profile.plan!=='both')missing.push('completed business plan and 24-month cash-flow forecast');
      if(!profile.fulltime)missing.push('whether the business will create full-time sustainable work for the applicant');
      else if(profile.fulltime==='no')failed.push('Futurpreneur requires the business to create full-time sustainable employment for the applicant (subject to offering-specific exceptions).');
      if(!profile.contractor)missing.push('whether the applicant is acting as an agent or contractor for an existing business');
      else if(profile.contractor==='yes')failed.push('Futurpreneur states applicants cannot be agents or contractors working for another existing business.');
      notes.push('Futurpreneur also reviews the business model and other offering-specific conditions.');
      fit=failed.length?'bad':missing.length?'needs':'good';
    } else if(p.id==='csbfp'){
      if(profile.province==='')missing.push('business province / territory');
      if(profile.registered==='')missing.push('business registration / active status');
      else if(profile.registered==='no'&&(stage==='idea'||stage==='prelaunch'))notes.push('Confirm the required registration and active-business steps with the participating financial institution before applying.');
      if(ctx.businessId==='agriculture')failed.push('Farming businesses are excluded from CSBFP.');
      if(actualRevenue>10000000)failed.push('The published gross-revenue ceiling is $10 million.');
      if(!ctx.lastYear&&stage!=='idea'&&stage!=='prelaunch')missing.push('actual gross annual revenue from the last completed year');
      if(!ctx.useTerms.length)missing.push('specific intended use of funds');
      notes.push('No published minimum annual-revenue threshold. Most Canadian start-ups and existing eligible small businesses with gross revenue of $10 million or less may apply.');
      notes.push('Term loans can cover eligible commercial property, equipment, leasehold improvements, intangible assets and working-capital costs; a line of credit can cover working-capital costs.');
      notes.push('Apply through a participating bank, credit union or caisse populaire. The financial institution makes the lending decision.');
      fit=failed.length?'bad':missing.length?'needs':'good';
    } else if(m.kind==='lender'&&p.id.indexOf('bdc-small-loan-')===0){
      if(!profile.province)missing.push('business province / territory');
      if(val('gp_years')==='')missing.push('time in business');
      if(!profile.profit)missing.push('profitability');
      else if(profile.profit!=='profit')failed.push('BDC publishes current profitability as a key screening criterion for this loan.');
      if(!ctx.creditUnknown&&ctx.credit<600)failed.push('BDC publishes a personal credit score of 600 or higher as a basic screening criterion.');
      if(ctx.creditUnknown)missing.push('owner personal credit score (or choose “unknown” in the base profile)');
      if(m.minRevenue&&actualRevenue<m.minRevenue) {
        if(ctx.lastYear===0)missing.push('completed-year actual revenue to assess BDC’s published '+money(m.minRevenue)+' annual-revenue screening criterion; year-to-date and projected revenue are not treated as a completed-year figure');
        else failed.push('The last completed year’s revenue entered is below BDC’s published '+money(m.minRevenue)+' annual-revenue screening criterion.');
      }
      if(p.id==='bdc-small-loan-100k'&&val('gp_years')!==''&&profile.years<2)failed.push('BDC publishes at least 24 months in business for its up-to-$100,000 Small Business Loan.');
      if(p.id==='bdc-small-loan-350k'&&profile.docs.indexOf('statements')<0)missing.push('financial statements covering the last 24 months for BDC’s larger loan range');
      if(profile.registered==='no')failed.push('BDC requires an active Canadian business.');
      if(!profile.registered)missing.push('business registration / active status');
      notes.push('BDC states that meeting its basic criteria does not guarantee approval; it reviews the business and its owners.');
      fit=failed.length?'bad':missing.length?'needs':'good';
    } else {
      if(m.kind==='private'&&['idea','prelaunch','under12'].indexOf(stage)>=0)return null;
      if(!profile.province)missing.push('business province / territory');
      if(!profile.stage)missing.push('business stage');
      if(!profile.profit)missing.push('profitability');
      if(!ctx.useTerms.length)missing.push('specific use of funds');
      if((m.kind==='asset'||(m.kind==='public'&&m.uses))&&!ctx.useTerms.length)return null;
      if((m.kind==='asset'||(m.kind==='public'&&m.uses))&&ctx.useTerms.length&&m.uses&&!m.uses.some(function(t){return ctx.useTerms.some(function(x){return x.indexOf(t)>=0||t.indexOf(x)>=0;});}))return null;
      if(m.verify)notes.push('The current local database does not contain enough verified product-level criteria to assess eligibility. Confirm revenue, operating-history, credit, province, repayment-frequency and fee requirements directly with the provider.');
      else if(m.kind==='private')notes.push('Provider-level screening criteria have not been verified in this database; treat this as a research lead, not a match.');
      else notes.push('Confirm product availability, eligible asset/use, down payment, security and repayment terms with the provider.');
      fit='needs';
    }
    return {program:p,fit:fit,missing:missing,failed:failed,notes:notes,kind:m.kind||'other'};
  }
  function build(){
    var host=document.getElementById('fundingActionReportOutput');if(!host)return;
    var biz=document.getElementById('biz'),businessId=biz?biz.value:'all',businessName=biz&&biz.options[biz.selectedIndex]?biz.options[biz.selectedIndex].text:'Business not selected';
    var purpose=(document.getElementById('journeyPurpose')&&document.getElementById('journeyPurpose').selectedIndex>=0)?document.getElementById('journeyPurpose').options[document.getElementById('journeyPurpose').selectedIndex].text:'Business growth';
    var target=Number(val('fundingTarget'))||0,projected=Number(val('rev_projected'))||0,lastYear=Number(val('rev_last_year'))||0,ytd=Number(val('rev_ytd'))||0,twoYears=Number(val('rev_two_years'))||0;
    var creditUnknown=!!(document.getElementById('businessCreditUnknown')&&document.getElementById('businessCreditUnknown').checked),credit=creditUnknown?0:Number(val('businessCreditScore'))||0;
    var profile=getProfile(),useTerms=termsForPurpose(purpose,profile.detail);
    var ctx={businessId:businessId,target:target,projected:projected,lastYear:lastYear,ytd:ytd,twoYears:twoYears,creditUnknown:creditUnknown,credit:credit,useTerms:useTerms};
    var programs=window.programs||[],results=[];
    programs.forEach(function(p){if(p.businesses.indexOf('all')<0&&p.businesses.indexOf(businessId)<0)return;var a=routeAssessment(p,profile,ctx);if(a)results.push(a);});
    var stageLabel=labels[profile.stage]||'Not provided';
    var generalMissing=[];
    [['gp_stage','business stage'],['gp_province','province / territory'],['gp_years','total time in business'],['gp_profit','profitability'],['gp_debt','outstanding business debt'],['gp_monthlyDebt','monthly debt payments'],['gp_cash','cash available after costs and existing debt'],['gp_contracts','signed contracts / confirmed sales'],['gp_contribution','owner contribution'],['gp_collateral','collateral preference'],['gp_guarantee','personal-guarantee preference'],['gp_useDetail','itemized use of funds']].forEach(function(x){if(val(x[0])==='')generalMissing.push(x[1]);});
    var snapshot='<div class="funding-report-summary"><b>Your business profile snapshot</b><br>'+esc(businessName)+' · '+esc(purpose)+'<br>Business stage: '+esc(stageLabel)+' · Province: '+esc(profile.province||'Not provided')+'<br>Funding target: '+money(target)+' · Last-year actual revenue: '+money(lastYear)+' · Year-to-date: '+money(ytd)+' · Expected full-year revenue: '+money(projected)+'<br>Profitability: '+esc(profile.profit||'Not provided')+' · Time in business: '+esc(val('gp_years')!==''?profile.years+' years':'Not provided')+'<br>Current industry: '+esc(profile.currentIndustry||businessName)+' · Time in target industry: '+(val('gp_industryMonths')?esc(profile.industryMonths+' months'):'Not provided')+'<br>Existing debt: '+(val('gp_debt')!==''?money(profile.debt):'Not provided')+' · Monthly debt payments: '+(val('gp_monthlyDebt')!==''?money(profile.monthlyDebt):'Not provided')+' · Cash after costs/debt: '+(val('gp_cash')!==''?money(profile.cash):'Not provided')+'<br>Unpaid invoices / receivables: '+(val('gp_receivables')!==''?money(profile.receivables):'Not provided')+'<br>Owner contribution: '+(val('gp_contribution')!==''?money(profile.contribution):'Not provided')+' · Contracts: '+esc(profile.contracts||'Not provided')+'<br>Personal credit: '+(creditUnknown?'Not provided':esc(credit))+'<br>Collateral: '+esc(profile.collateral||'Not provided')+' · Personal guarantee: '+esc(profile.guarantee||'Not provided')+'<br>Funding-use details: '+esc(profile.detail||'Not provided')+'</div>'
    var sections=[['Potential fit against published criteria','good'],['Possible route — information missing','needs'],['Published criterion appears unmet','bad']];
    var html=snapshot;
    if(profile.stage==='newindustry'&&!profile.currentIndustry)generalMissing.push('current industry / existing business activity');
    if(profile.stage==='newindustry'&&val('gp_industryMonths')==='')generalMissing.push('time operating in the target industry');
    var missingSummary=generalMissing.slice();
    results.forEach(function(r){r.missing.forEach(function(x){if(missingSummary.indexOf(x)<0)missingSummary.push(x);});});
    sections.forEach(function(section){
      var items=results.filter(function(r){return r.fit===section[1];});
      if(!items.length)return;
      html+='<div class="gp-report-group"><h3>'+section[0]+'</h3>';
      var kindGroups=[['public','Government programs and public incentives'],['startup','Startup financing'],['lender','Bank and development-lender financing'],['private','Private lenders — criteria need provider confirmation'],['asset','Equipment and asset financing'],['other','Other financing routes']];
      kindGroups.forEach(function(group){
        var grouped=items.filter(function(r){return r.kind===group[0];});if(!grouped.length)return;
        html+='<h4>'+group[1]+'</h4>';
        grouped.forEach(function(r){
          var p=r.program;
          html+='<article class="gp-report-card"><span class="gp-report-status '+section[1]+'">'+section[0]+'</span><h4>'+esc(p.name)+'</h4><p><b>Why it appears:</b> '+esc(p.note||'Review provider information.')+'</p>';
          if(r.failed.length)html+='<p><b>Potential barrier:</b> '+esc(r.failed.join(' '))+'</p>';
          if(r.missing.length)html+='<p><b>Still needed:</b> '+esc(r.missing.join('; '))+'.</p>';
          r.notes.forEach(function(n){html+='<p>'+esc(n)+'</p>';});
          html+='<p><b>Published amount information:</b> '+esc(p.amountLabel||((p.max>0)?'Published maximum '+money(p.max)+'; conditions and sub-limits apply':'No fixed amount recorded in this database'))+'</p>';
          html+='<a href="'+esc(p.url)+'" target="_blank" rel="noopener">Open official / provider information ↗</a><p class="gp-muted">Database last checked: '+esc(p.checked||'not recorded')+'. Verify current terms directly before applying.</p></article>';
        });
      });
      html+='</div>';
    });
    var unknownProviders=results.filter(function(r){return r.kind==='private'&&r.fit==='needs';});
    if(!results.length)html+='<div class="gp-alert">No relevant records were found for this combination. Check the business category and funding purpose, then consult the official government business-support finder.</div>';
    html+='<div class="gp-report-group"><h3>What is still missing?</h3><ul class="gp-next-list">'+(missingSummary.length?missingSummary.map(function(x){return '<li>'+esc(x)+'</li>';}).join(''):'<li>No additional matching fields were identified, but providers may request further documents during underwriting.</li>')+'</ul>';
    if(profile.stage==='newindustry')html+='<p><b>Industry transition:</b> Your total business operating history is not automatically the same as your experience in the target industry. Keep the two separate and prepare evidence of relevant management, trade, contracts, licensing and training experience. Current industry entered: '+esc(profile.currentIndustry||'Not provided')+'; time in target industry: '+(val('gp_industryMonths')?esc(profile.industryMonths+' months'):'Not provided')+'.</p>';
    if(profile.cash>0&&profile.monthlyDebt>0)html+='<p><b>Cash-flow note:</b> You entered '+money(profile.cash)+' available monthly after existing debt payments. Compare this with the proposed new payment and retain a reserve for tax, payroll, seasonal changes and late customer payments. This is not a lender debt-service calculation.</p>';
    if(profile.receivables>0)html+='<p><b>Receivables:</b> You entered '+money(profile.receivables)+' in unpaid invoices. Prepare an aged receivables report and distinguish invoices from cash already collected.</p>';
    if(profile.contribution>0)html+='<p><b>Owner contribution:</b> Your entered contribution is '+money(profile.contribution)+'. Confirm whether the lender requires a minimum equity contribution or down payment.</p>';
    if(profile.docs.length)html+='<p><b>Documents already available:</b> '+esc(profile.docs.join(', '))+'.</p>';
    else html+='<p><b>Documents:</b> You have not selected any documents as ready yet. Use the checklist above to identify what you can prepare.</p>';
    html+='<h3>Practical next steps</h3><ol class="gp-next-list"><li>Prepare an itemized funding budget and supplier quotes for the exact use of funds.</li><li>Gather the available financial statements, business tax filings, bank statements, contracts and business registration documents.</li><li>Prepare a monthly cash-flow forecast that includes existing debt, proposed repayments, payroll, taxes, seasonality and late customer payments.</li><li>For construction, include signed contracts, job budgets, gross margins, receivables, holdbacks and supplier payment timing.</li><li>Contact the provider using its official page and confirm current eligibility, fees, repayment frequency, security, personal guarantee and total repayment in writing.</li><li>Apply only after reviewing the full cost and confirming the business can afford repayments under a conservative scenario.</li></ol></div>';
    html+='<div class="gp-alert"><b>Important:</b> This is a preliminary rules-based screening report, not AI, underwriting, financial advice, a credit decision or a promise of eligibility or approval. A “potential fit” means only that the information entered does not conflict with the published screening points recorded here. Some provider requirements may be unpublished or may have changed.</div>';
    host.innerHTML=html;host.hidden=false;host.scrollIntoView({behavior:'smooth',block:'start'});
    write();
  }
  function init(){
    if(!document.getElementById(rootId))return;
    mount();
    var screen=document.getElementById(rootId);
    screen.addEventListener('click',function(e){
      var btn=e.target.closest('[data-build-funding-report]');if(!btn)return;
      e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();build();
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
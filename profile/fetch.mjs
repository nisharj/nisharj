import {readFile,writeFile,mkdir} from 'node:fs/promises';
const cfg=JSON.parse(await readFile(new URL('config.json',import.meta.url)));
if(!process.env.GITHUB_TOKEN){console.log('No GITHUB_TOKEN; leaving existing cards alone.');process.exit(0);}
const query=`query($login:String!,$cursor:String){user(login:$login){
 contributionsCollection{totalCommitContributions totalPullRequestContributions totalIssueContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}}
 repositories(first:50,after:$cursor,privacy:PUBLIC,isFork:false,ownerAffiliations:[OWNER]){totalCount pageInfo{hasNextPage endCursor} nodes{stargazerCount languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}
}}`;
let cursor=null,user,stars=0,langs={};
do {
 const response=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,'Content-Type':'application/json','User-Agent':'Profile-Cards'},body:JSON.stringify({query,variables:{login:cfg.user,cursor}}),signal:AbortSignal.timeout(20000)});
 if(!response.ok)throw new Error('GitHub returned '+response.status);
 const result=await response.json();
 if(result.errors?.length||!result.data?.user)throw new Error('GitHub GraphQL returned no usable public profile data');
 user=result.data.user;
 for(const repo of user.repositories.nodes){
  stars+=repo.stargazerCount;
  for(const lang of repo.languages.edges)langs[lang.node.name]=(langs[lang.node.name]||0)+lang.size;
 }
 cursor=user.repositories.pageInfo.hasNextPage?user.repositories.pageInfo.endCursor:null;
} while(cursor);
const c=user.contributionsCollection;
await mkdir(new URL('data/',import.meta.url),{recursive:true});
await writeFile(new URL('data/github.json',import.meta.url),JSON.stringify({stats:[c.totalCommitContributions,c.totalPullRequestContributions,c.totalIssueContributions,stars,user.repositories.totalCount],total:c.contributionCalendar.totalContributions,weeks:c.contributionCalendar.weeks,langs}));

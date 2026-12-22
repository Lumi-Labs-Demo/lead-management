import { Worker } from '@notionhq/workers'
const worker = new Worker()
export default worker
worker.customBlock('leadManager', {
  path: './blocks/hello-world', command: 'npx vite build', output: 'dist',
  name: 'Lead manager', description: 'A visual opportunity pipeline', icon: {type:'emoji',emoji:'📋'}, slashCommand:'lead-manager', version:1,
  grants: [{ action: 'page.read', resource: 'data_source:opportunities' }],
  dataSources: { opportunities: { name:'Opportunities', description:'Opportunities to display in the pipeline', icon:{type:'emoji',emoji:'💼'}, properties: {
    name:{name:'Deal Name',type:'title'}, stage:{name:'Stage',type:'select'}, value:{name:'Value',type:'number'}, forecast:{name:'Forecast Category',type:'select'}
  } } }
})

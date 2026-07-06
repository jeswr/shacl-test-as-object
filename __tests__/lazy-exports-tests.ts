import shapes, {
  inferencedEntries,
  InferencedNodeShapesMapPromise,
  InferencedProxiedNodeShapes,
  InferencedProxiedNodeShapesMapPromise,
  NodeShapesMapPromise,
  ProxiedNodeShapes,
  ProxiedNodeShapesMapPromise,
} from '../lib';

const personShape = 'http://datashapes.org/sh/tests/core/complex/personexample.test#PersonShape';

describe('The lazy module-level exports', () => {
  it('Should resolve the same entries on repeated awaits', async () => {
    expect(await shapes).toBe(await shapes);
    expect((await shapes).length).toEqual(95);
  });
  it('Should support catch and finally like a native promise', async () => {
    let ranFinally = false;
    const entries = await shapes.finally(() => { ranFinally = true; });
    expect(ranFinally).toEqual(true);
    expect(entries.length).toEqual(95);
    expect(await inferencedEntries.catch(() => [])).toHaveLength(95);
  });
  it('Should expose a map of NodeShapes keyed by term value', async () => {
    const map = await NodeShapesMapPromise;
    expect(Object.keys(map)).toHaveLength(95);
    expect(map[personShape].term.value).toEqual(personShape);
  });
  it('Should expose a map of inferenced NodeShapes keyed by term value', async () => {
    const map = await InferencedNodeShapesMapPromise;
    expect(Object.keys(map)).toHaveLength(95);
    expect(map[personShape].term.value).toEqual(personShape);
  });
  it('Should expose proxied NodeShapes and their map', async () => {
    const proxied = await ProxiedNodeShapes;
    expect(proxied).toHaveLength(95);
    const map = await ProxiedNodeShapesMapPromise;
    expect(Object.keys(map)).toHaveLength(95);
    expect(`${map[personShape]['rdf:type']}`).toEqual('http://www.w3.org/ns/shacl#NodeShape');
  });
  it('Should expose inferenced proxied NodeShapes and their map', async () => {
    const proxied = await InferencedProxiedNodeShapes;
    expect(proxied).toHaveLength(95);
    const map = await InferencedProxiedNodeShapesMapPromise;
    expect(Object.keys(map)).toHaveLength(95);
    expect(`${map[personShape]['rdf:type']}`).toEqual('http://www.w3.org/ns/shacl#NodeShape');
  });
});

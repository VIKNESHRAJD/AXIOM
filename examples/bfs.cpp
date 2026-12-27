#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    // Vertices A through F use indices 0 through 5.
    vector<array<int,3>> edges{{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,3,8},{2,4,10},{3,4,2},{3,5,6},{4,5,3}};
    vector<vector<pair<int,int>>> adj(6);
    for(auto [u,v,w]:edges){
        adj[u].push_back({v,w});
        adj[v].push_back({u,w});
    }
    queue<int> q;
    q.push(0);
    set<int> seen{0};
    while(!q.empty()){
        int u=q.front();
        q.pop();
        cout<<u<<' ';
        for(auto [v,w]:adj[u])
            if(seen.insert(v).second) q.push(v);
    }
}

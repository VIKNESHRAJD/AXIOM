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

void show(const vector<int>& nums){
    for(int x:nums) cout << x << " ";
    cout << "\n";
}
int main(){
    // Vertices A through F use indices 0 through 5.
    vector<array<int,3>> edges{{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,3,8},{2,4,10},{3,4,2},{3,5,6},{4,5,3}};
    vector<vector<pair<int,int>>> adj(6);
    for(auto [u,v,w]:edges){
        adj[u].push_back({v,w});
        adj[v].push_back({u,w});
    }
    vector<int> d(6,1000000);
    d[0]=0;
    vector<bool> used(6);
    for(int i=0;i<6;++i){
        int u=-1;
        for(int j=0;j<6;++j)
            if(!used[j] && (u<0 || d[j]<d[u])) u=j;
        used[u]=true;
        for(auto [v,w]:adj[u])
            d[v]=min(d[v],d[u]+w);
    }
    show(d);
}

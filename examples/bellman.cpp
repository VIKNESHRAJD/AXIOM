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
    vector<array<int,3>> edges{{0,1,4},{0,2,2},{1,2,-3},{1,3,5},{2,3,4},{2,4,6},{3,4,1},{3,5,5},{4,5,2}};
    const int INF=1000000;
    vector<int> d(6,INF);
    d[0]=0;
    for(int i=1;i<6;++i)
        for(auto [u,v,w]:edges)
            if(d[u]!=INF) d[v]=min(d[v],d[u]+w);
    for(auto [u,v,w]:edges)
        assert(d[u]==INF || d[v]<=d[u]+w);
    show(d);
}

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
    vector<int> p{0,1,2,3,4,5};
    function<int(int)> root=[&](int u){
        if(p[u]==u) return u;
        return p[u]=root(p[u]);
    };
    sort(edges.begin(),edges.end(),
        [](auto a,auto b){return a[2]<b[2];});
    int cost=0;
    for(auto [u,v,w]:edges){
        int x=root(u),y=root(v);
        if(x!=y){p[x]=y;cost+=w;}
    }
    cout << cost;
}

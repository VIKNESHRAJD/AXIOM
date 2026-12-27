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
    vector<array<int,2>> edges{{0,1},{1,2},{2,0},{1,3},{2,4},{3,4},{4,5},{5,3}};
    vector<bool> seen(6);
    vector<int> order;
    function<void(int,bool)> visit=[&](int u,bool rev){
        seen[u]=true;
        if(rev) cout<<u<<' ';
        for(auto [a,b]:edges){
            if(rev) swap(a,b);
            if(a==u && !seen[b]) visit(b,rev);
        }
        if(!rev) order.push_back(u);
    };
    for(int u=0;u<6;u++) if(!seen[u]) visit(u,false);
    seen.assign(6,false);
    reverse(order.begin(),order.end());
    for(int u:order) if(!seen[u]){
        cout<<"Group ";
        visit(u,true);
    }
}
